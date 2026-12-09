"""Vstupní bod rozšíření: Sellbird zavolá ``install(registry)`` při startu.

Přidává:
- příkazy ``sellbird innteo-sken``, ``innteo-ares``, ``innteo-volani``, ``innteo-souhlas``
- kroky v každém cyklu: sken pár nových webů, ARES pro pár nových IČO,
  štítek u konceptů s robotickými frázemi
- pravidlo odeslání: studený e-mail jen se souhlasem (souhlasy.txt)
- české obory pro OpenStreetMap a české odkazy na stránky o týmu
"""

from __future__ import annotations

import asyncio
import logging
from pathlib import Path

from innteo_sellbird import cz, db, pravidla, styl

logger = logging.getLogger("innteo")

SKEN_ZA_CYKLUS = 4      # každý krok cyklu má v Sellbirdu limit 2 minuty
ARES_ZA_CYKLUS = 6
TIMEOUT_WEBU = 8.0


def _db_path() -> str:
    from sellbird.state import StateManager
    return StateManager().db_path


async def _pripravit_db() -> str:
    from sellbird.state import StateManager
    state = StateManager()
    await state.init_db()
    return state.db_path


# ── práce ───────────────────────────────────────────────────────────────

async def skenuj(limit: int, znovu: bool = False, timeout: float = 15.0, vypis=None) -> dict:
    from innteo_sellbird.sken import http_fetch, skenuj_firmu

    db_path = await _pripravit_db()
    firmy = await db.firmy_ke_skenu(db_path, limit, znovu)
    fetch, zavrit = http_fetch(timeout)
    pocty = {"firem": len(firmy), "ok": 0, "nedostupne": 0, "se_signalem": 0}
    try:
        for f in firmy:
            vysledek = await skenuj_firmu(f.get("website") or "", f.get("domain") or "", fetch)
            await db.ulozit_sken(db_path, f["id"], vysledek)
            if vysledek["stav"] == "ok":
                pocty["ok"] += 1
                pocty["se_signalem"] += bool(vysledek["signaly"])
            else:
                pocty["nedostupne"] += 1
            if vypis:
                kody = ", ".join(s["kod"] for s in vysledek["signaly"]) or "-"
                vypis(f"  {vysledek.get('skore', 0):>3}  {f['name'][:40]:40}  {kody}"
                      + (f"  ({vysledek['chyba']})" if vysledek.get("chyba") else ""))
    finally:
        await zavrit()
    return pocty


async def over_v_ares(limit: int, znovu: bool = False, vypis=None) -> dict:
    from innteo_sellbird.ares import http_get_json, over_firmu

    db_path = await _pripravit_db()
    firmy = await db.firmy_k_ares(db_path, limit, znovu)
    get_json, zavrit = http_get_json()
    pocty = {"firem": len(firmy), "overeno": 0, "s_jednatelem": 0, "chyba": 0}
    try:
        for f in firmy:
            v = await over_firmu(f["ico"], get_json)
            if not v["ok"]:
                pocty["chyba"] += 1
                if vypis:
                    vypis(f"  {f['ico']}  {f['name'][:40]:40}  {v['chyba']}")
                continue
            await db.ulozit_ares(db_path, f["company_id"], v["nazev"], v["adresa"], v["jednatele"])
            pocty["overeno"] += 1
            pocty["s_jednatelem"] += bool(v["jednatele"])
            if vypis:
                lide = ", ".join(j["jmeno"] for j in v["jednatele"]) or "-"
                vypis(f"  {f['ico']}  {(v['nazev'] or f['name'])[:40]:40}  {lide}")
            await asyncio.sleep(0.3)
    finally:
        await zavrit()
    return pocty


# ── kroky v cyklu ───────────────────────────────────────────────────────

async def krok_sken(ctx) -> None:
    pocty = await skenuj(SKEN_ZA_CYKLUS, timeout=TIMEOUT_WEBU)
    if pocty["firem"]:
        logger.info(f"INNTEO sken: {pocty['ok']} webů přečteno, {pocty['se_signalem']} se signálem MaR, "
                    f"{pocty['nedostupne']} nedostupných.")


async def krok_ares(ctx) -> None:
    pocty = await over_v_ares(ARES_ZA_CYKLUS)
    if pocty["firem"]:
        logger.info(f"INNTEO ARES: {pocty['overeno']} firem ověřeno, {pocty['s_jednatelem']} s jednatelem.")


async def krok_styl(ctx) -> None:
    pocty = await styl.oznac_koncepty(await _pripravit_db())
    if pocty["oznaceno"]:
        logger.info(f"INNTEO styl: {pocty['oznaceno']} konceptů s robotickými frázemi označeno v Outboxu.")


# ── příkazy ─────────────────────────────────────────────────────────────

def _cmd_sken(parser):
    parser.add_argument("--limit", type=int, default=50, help="kolik firem najednou (výchozí 50)")
    parser.add_argument("--znovu", action="store_true", help="přečíst i už skenované weby")

    def run(args):
        print(f"\n  Čtu weby firem a hledám signály MaR (nejvýš {args.limit})...\n")
        p = asyncio.run(skenuj(args.limit, args.znovu, vypis=print))
        if not p["firem"]:
            print("  Žádná firma ke skenu. Najděte firmy: sellbird discover\n")
            return
        print(f"\n  Hotovo: {p['ok']} webů přečteno, {p['se_signalem']} se signálem, "
              f"{p['nedostupne']} nedostupných.\n  Další krok: sellbird innteo-ares\n")
    return run


def _cmd_ares(parser):
    parser.add_argument("--limit", type=int, default=50)
    parser.add_argument("--znovu", action="store_true", help="ověřit i už ověřené firmy")

    def run(args):
        print("\n  Dohledávám jednatele v ARES podle IČO z webu...\n")
        p = asyncio.run(over_v_ares(args.limit, args.znovu, vypis=print))
        if not p["firem"]:
            print("  Žádná firma s IČO k ověření. Nejdřív: sellbird innteo-sken\n")
            return
        print(f"\n  Hotovo: {p['overeno']} ověřeno, {p['s_jednatelem']} s jednatelem, {p['chyba']} chyb.\n"
              "  Další krok: sellbird innteo-volani\n")
    return run


def _cmd_volani(parser):
    parser.add_argument("--min-skore", type=int, default=10, help="jen firmy s aspoň tímto skóre (výchozí 10)")
    parser.add_argument("--jen-s-telefonem", action="store_true")
    parser.add_argument("--limit", type=int, default=0, help="nejvýš tolik firem (0 = všechny)")
    parser.add_argument("--vystup", default="", help="složka pro soubory (výchozí data/volani)")

    def run(args):
        from datetime import date

        from sellbird.config import compliance_of, load_config
        from sellbird.workspace_home import current_home

        from innteo_sellbird.volani import sestav_seznam, zapis_csv, zapis_html

        config = load_config()
        blokovane = list(compliance_of(config).do_not_contact or [])
        firmy = asyncio.run(db.podklady_k_volani(asyncio.run(_pripravit_db())))
        radky = sestav_seznam(firmy, min_skore=args.min_skore, jen_s_telefonem=args.jen_s_telefonem,
                              blokovane=blokovane, limit=args.limit)
        slozka = Path(args.vystup) if args.vystup else Path(current_home().data_dir) / "volani"
        jmeno = f"volani-{date.today().isoformat()}"
        zapis_csv(radky, slozka / f"{jmeno}.csv")
        zapis_html(radky, slozka / f"{jmeno}.html", config.persona.company)
        print(f"\n  {len(radky)} firem k obvolání (z {len(firmy)} v databázi).")
        print(f"  Excel: {slozka / (jmeno + '.csv')}")
        print(f"  K tisku / v mobilu: {slozka / (jmeno + '.html')}\n")
    return run


def _cmd_souhlas(parser):
    parser.add_argument("adresa", nargs="?", default="",
                        help="e-mail nebo doména, která souhlasila se zasláním podkladů")
    parser.add_argument("--poznamka", default="", help="kdy a jak souhlas padl (doporučeno)")

    def run(args):
        from datetime import date
        cesta = pravidla.soubor_souhlasu()
        if not args.adresa:
            souhlasy = sorted(pravidla.nacti_souhlasy(cesta))
            print(f"\n  {len(souhlasy)} adres a domén se souhlasem ({cesta}):")
            for s in souhlasy:
                print(f"    {s}")
            print()
            return
        hodnota = args.adresa.strip().lower().removeprefix("@")
        if hodnota in pravidla.nacti_souhlasy(cesta):
            print(f"\n  {hodnota} už souhlas má.\n")
            return
        poznamka = f"  # {date.today().isoformat()} {args.poznamka}".rstrip()
        with open(cesta, "a", encoding="utf-8") as f:
            f.write(f"{hodnota}{poznamka}\n")
        print(f"\n  Zapsáno: {hodnota}. Schválený e-mail na tuto adresu odejde v dalším cyklu.\n")
    return run


def install(registry) -> None:
    cz.pridej_osm_obory()
    cz.pridej_ceske_odkazy()
    registry.add_send_rule("innteo.souhlas", pravidla.pravidlo_souhlas)
    registry.add_tick_step("innteo.sken", krok_sken)
    registry.add_tick_step("innteo.ares", krok_ares)
    registry.add_tick_step("innteo.styl", krok_styl)
    registry.add_cli_command("innteo-sken", _cmd_sken, help="INNTEO: signály MaR z webů firem")
    registry.add_cli_command("innteo-ares", _cmd_ares, help="INNTEO: jednatelé z ARES podle IČO")
    registry.add_cli_command("innteo-volani", _cmd_volani, help="INNTEO: seznam firem k obvolání")
    registry.add_cli_command("innteo-souhlas", _cmd_souhlas,
                             help="INNTEO: zapsat souhlas se zasláním e-mailu")
