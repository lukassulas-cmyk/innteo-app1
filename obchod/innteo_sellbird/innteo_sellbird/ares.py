"""Kdo ve firmě rozhoduje: jednatelé a členové statutárního orgánu z ARES.

ARES je veřejný registr Ministerstva financí s otevřeným REST API bez
registrace. Podle IČO (najde ho sken webu v patičce) vrátí obchodní jméno,
sídlo a ze záznamu obchodního rejstříku statutární orgán.

Sellbirdův vlastní hledač lidí umí jen anglické a francouzské weby, u české
firmy je ale jednatel v rejstříku vždycky. Bereme jen aktuální členy
(bez data výmazu) a jen jméno a funkci.
"""

from __future__ import annotations

import asyncio
from typing import Any, Awaitable, Callable

ARES_ZAKLAD = "https://ares.gov.cz/ekonomicke-subjekty-v-be/rest"
PAUZA = 0.3   # ARES snese stovky dotazů za minutu, my jdeme pomalu

# get_json(url) -> (http_status, data | None)
GetJson = Callable[[str], Awaitable[tuple[int, Any]]]


def _hezke_jmeno(jmeno: str, prijmeni: str) -> str:
    def oprav(s: str) -> str:
        s = (s or "").strip()
        return s.title() if s.isupper() else s
    return " ".join(x for x in (oprav(jmeno), oprav(prijmeni)) if x)


def _funkce(clen: dict) -> str:
    """Název funkce, ať ho ARES vrátí kdekoli v záznamu člena."""
    for klic in ("funkce", "clenstvi", "angazma"):
        hodnota = clen.get(klic)
        if isinstance(hodnota, str) and hodnota.strip():
            return hodnota.strip()
        if isinstance(hodnota, dict):
            vnoreno = _funkce(hodnota)
            if vnoreno:
                return vnoreno
    for klic in ("nazev", "nazevAngazma", "typAngazma"):
        hodnota = clen.get(klic)
        if isinstance(hodnota, str) and hodnota.strip():
            return hodnota.strip()
    return ""


def _je_aktualni(clen: dict) -> bool:
    if clen.get("datumVymazu"):
        return False
    for vnoreny in clen.values():
        if isinstance(vnoreny, dict) and vnoreny.get("datumVymazu"):
            return False
    return True


def jednatele_z_vr(data: Any) -> list[dict]:
    """Aktuální fyzické osoby ze statutárních orgánů v odpovědi ARES (VR)."""
    if not isinstance(data, dict):
        return []
    zaznamy = data.get("zaznamy") or []
    if isinstance(zaznamy, list) and zaznamy:
        primarni = [z for z in zaznamy if isinstance(z, dict) and z.get("primarniZaznam")]
        zaznamy = primarni or zaznamy[:1]
    else:
        zaznamy = [data]

    lide: list[dict] = []

    def projdi(uzel: Any, organ: str = "") -> None:
        if isinstance(uzel, list):
            for x in uzel:
                projdi(x, organ)
            return
        if not isinstance(uzel, dict):
            return
        organ = uzel.get("nazevOrganu") or organ
        osoba = uzel.get("fyzickaOsoba")
        if isinstance(osoba, dict) and _je_aktualni(uzel) and not osoba.get("datumVymazu"):
            jmeno = _hezke_jmeno(osoba.get("jmeno", ""), osoba.get("prijmeni", ""))
            if jmeno and all(c["jmeno"] != jmeno for c in lide):
                lide.append({"jmeno": jmeno,
                             "funkce": _funkce(uzel) or ("jednatel" if "statut" in organ.lower() else ""),
                             "organ": organ})
            return
        for klic, hodnota in uzel.items():
            if klic in ("statutarniOrgany", "clenoveOrganu", "clenoveStatutarnihoOrganu") or \
                    isinstance(hodnota, (list, dict)):
                projdi(hodnota, organ)

    for z in zaznamy:
        if isinstance(z, dict):
            projdi(z.get("statutarniOrgany") or [])
    return lide[:4]


def zakladni_udaje(data: Any) -> tuple[str, str]:
    """(obchodní jméno, adresa sídla) ze základního záznamu ARES."""
    if not isinstance(data, dict):
        return "", ""
    nazev = str(data.get("obchodniJmeno") or "")
    sidlo = data.get("sidlo") if isinstance(data.get("sidlo"), dict) else {}
    return nazev, str(sidlo.get("textovaAdresa") or "")


async def over_firmu(ico: str, get_json: GetJson) -> dict:
    """Obchodní jméno, sídlo a jednatelé pro jedno IČO."""
    status, zaklad = await get_json(f"{ARES_ZAKLAD}/ekonomicke-subjekty/{ico}")
    if status == 404:
        return {"ok": False, "chyba": "IČO v ARES neexistuje"}
    if status != 200:
        return {"ok": False, "chyba": f"ARES neodpověděl ({status or 'bez spojení'})"}
    nazev, adresa = zakladni_udaje(zaklad)
    await asyncio.sleep(PAUZA)
    status, vr = await get_json(f"{ARES_ZAKLAD}/ekonomicke-subjekty-vr/{ico}")
    jednatele = jednatele_z_vr(vr) if status == 200 else []
    return {"ok": True, "nazev": nazev, "adresa": adresa, "jednatele": jednatele}


def http_get_json(timeout: float = 20.0):
    """Výchozí dotazy na ARES přes Sellbirdův bezpečný klient. Vrací (get_json, zavřít)."""
    from sellbird.public_http import public_http_client

    client = public_http_client(timeout=timeout, headers={"Accept": "application/json"})

    async def get_json(url: str):
        try:
            r = await client.get(url)
        except Exception:
            return 0, None
        try:
            return r.status_code, r.json()
        except ValueError:
            return r.status_code, None

    return get_json, client.aclose
