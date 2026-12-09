"""Vlastní tabulka rozšíření v databázi Sellbirdu.

Sellbird ukládá každý fakt jako řádek v ``observations``, ale do ní smí jen
signály z jeho schváleného slovníku. České signály MaR proto žijí ve vlastní
tabulce ``innteo_mar``: jeden řádek na firmu. Sellbirdu nic nemění, jen přidává.
"""

from __future__ import annotations

import json
from contextlib import asynccontextmanager

import aiosqlite

SCHEMA = """
CREATE TABLE IF NOT EXISTS innteo_mar (
    company_id TEXT PRIMARY KEY,
    ico TEXT DEFAULT '',
    signaly_json TEXT DEFAULT '[]',
    skore INTEGER DEFAULT 0,
    telefony_json TEXT DEFAULT '[]',
    emaily_json TEXT DEFAULT '[]',
    jednatele_json TEXT DEFAULT '[]',
    ares_nazev TEXT DEFAULT '',
    ares_adresa TEXT DEFAULT '',
    stav TEXT DEFAULT '',
    chyba TEXT DEFAULT '',
    skenovano TIMESTAMP,
    ares_overeno TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_innteo_mar_skore ON innteo_mar(skore);
"""


@asynccontextmanager
async def spojeni(db_path: str):
    async with aiosqlite.connect(db_path, timeout=30) as db:
        db.row_factory = aiosqlite.Row
        await db.executescript(SCHEMA)
        yield db


async def firmy_ke_skenu(db_path: str, limit: int, znovu: bool = False) -> list[dict]:
    """Firmy s webem, které ještě nemají sken (nebo všechny, když ``znovu``)."""
    async with spojeni(db_path) as db:
        sql = ("SELECT c.id, c.name, c.website, c.domain FROM companies c "
               "LEFT JOIN innteo_mar m ON m.company_id = c.id "
               "WHERE (c.website != '' OR c.domain != '') ")
        if not znovu:
            sql += "AND m.skenovano IS NULL "
        sql += "ORDER BY c.created_at LIMIT ?"
        async with db.execute(sql, (limit,)) as cur:
            return [dict(r) for r in await cur.fetchall()]


async def ulozit_sken(db_path: str, company_id: str, vysledek: dict) -> None:
    async with spojeni(db_path) as db:
        await db.execute(
            """INSERT INTO innteo_mar (company_id, ico, signaly_json, skore, telefony_json,
                   emaily_json, stav, chyba, skenovano)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
               ON CONFLICT(company_id) DO UPDATE SET
                   ico = CASE WHEN excluded.ico != '' THEN excluded.ico ELSE innteo_mar.ico END,
                   signaly_json = excluded.signaly_json, skore = excluded.skore,
                   telefony_json = excluded.telefony_json, emaily_json = excluded.emaily_json,
                   stav = excluded.stav, chyba = excluded.chyba,
                   skenovano = CURRENT_TIMESTAMP""",
            (company_id, vysledek.get("ico", ""),
             json.dumps(vysledek.get("signaly", []), ensure_ascii=False),
             int(vysledek.get("skore", 0)),
             json.dumps(vysledek.get("telefony", []), ensure_ascii=False),
             json.dumps(vysledek.get("emaily", []), ensure_ascii=False),
             vysledek.get("stav", ""), vysledek.get("chyba", "")[:300]))
        await _doplnit_poznamky(db, company_id, vysledek.get("signaly") or [])
        await db.commit()


ZNACKA_POZNAMEK = "[INNTEO MaR]"
# Anglická klíčová slova, podle kterých Sellbirdův Writer vybírá část
# signal_playbook.md, která se k faktům hodí.
_KLIC_PRO_WRITER = {"NABOR_TECHNIKA": "hiring", "MAR_SYSTEM": "uses ", "TECHNOLOGIE_BUDOVY": "uses ",
                    "DOTACE": "funding", "REKONSTRUKCE": "new business"}


def poznamka_ze_signalu(signaly: list[dict]) -> str:
    if not signaly:
        return ""
    casti = []
    for s in signaly[:3]:
        dukaz = " ".join(str(s.get("dukaz", "")).split())[:160]
        klic = _KLIC_PRO_WRITER.get(s.get("kod", ""), "")
        casti.append(f"{s.get('popis', '')} (z webu: „{dukaz}“){' [' + klic.strip() + ']' if klic else ''}")
    return f"{ZNACKA_POZNAMEK} " + "; ".join(casti)


def nahradit_poznamku(stara: str, nova: str) -> str:
    """Staré poznámky bez předchozího bloku INNTEO, plus nový blok."""
    radky = [r for r in (stara or "").split("\n") if not r.startswith(ZNACKA_POZNAMEK)]
    zaklad = "\n".join(radky).strip()
    return (zaklad + ("\n" if zaklad and nova else "") + nova).strip()


async def _doplnit_poznamky(db, company_id: str, signaly: list[dict]) -> None:
    """Signály MaR do poznámek kontaktů firmy: Writer je bere jako fakta."""
    nova = poznamka_ze_signalu(signaly)
    async with db.execute("SELECT id, personalization_notes FROM prospects WHERE company_id = ?",
                          (company_id,)) as cur:
        kontakty = [dict(r) for r in await cur.fetchall()]
    for k in kontakty:
        text = nahradit_poznamku(k["personalization_notes"] or "", nova)
        if text != (k["personalization_notes"] or ""):
            await db.execute("UPDATE prospects SET personalization_notes = ? WHERE id = ?",
                             (text, k["id"]))


async def firmy_k_ares(db_path: str, limit: int, znovu: bool = False) -> list[dict]:
    async with spojeni(db_path) as db:
        sql = ("SELECT m.company_id, m.ico, c.name FROM innteo_mar m "
               "JOIN companies c ON c.id = m.company_id WHERE m.ico != '' ")
        if not znovu:
            sql += "AND m.ares_overeno IS NULL "
        sql += "ORDER BY m.skore DESC LIMIT ?"
        async with db.execute(sql, (limit,)) as cur:
            return [dict(r) for r in await cur.fetchall()]


async def ulozit_ares(db_path: str, company_id: str, nazev: str, adresa: str,
                      jednatele: list[dict]) -> None:
    async with spojeni(db_path) as db:
        await db.execute(
            """UPDATE innteo_mar SET ares_nazev = ?, ares_adresa = ?, jednatele_json = ?,
                   ares_overeno = CURRENT_TIMESTAMP WHERE company_id = ?""",
            (nazev, adresa, json.dumps(jednatele, ensure_ascii=False), company_id))
        await db.commit()


async def podklady_k_volani(db_path: str) -> list[dict]:
    """Všechny firmy se vším, co o nich víme, pro seznam k obvolání."""
    async with spojeni(db_path) as db:
        async with db.execute(
            """SELECT c.id, c.name, c.website, c.domain, c.industry, c.location, c.phone,
                      c.source, m.ico, m.signaly_json, m.skore, m.telefony_json,
                      m.emaily_json, m.jednatele_json, m.ares_nazev, m.ares_adresa, m.stav
               FROM companies c LEFT JOIN innteo_mar m ON m.company_id = c.id""") as cur:
            firmy = [dict(r) for r in await cur.fetchall()]
        async with db.execute(
            """SELECT company_id, first_name, last_name, title, email, email_status, phone
               FROM prospects WHERE company_id != ''""") as cur:
            lide: dict[str, list[dict]] = {}
            for r in await cur.fetchall():
                lide.setdefault(r["company_id"], []).append(dict(r))
    for f in firmy:
        for sloupec in ("signaly_json", "telefony_json", "emaily_json", "jednatele_json"):
            try:
                f[sloupec[:-5]] = json.loads(f.pop(sloupec) or "[]")
            except (TypeError, ValueError):
                f[sloupec[:-5]] = []
        f["skore"] = int(f.get("skore") or 0)
        f["kontakty"] = lide.get(f["id"], [])
    return firmy
