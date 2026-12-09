"""Sken webu firmy na české signály, že potřebuje MaR.

Bez modelu, bez placených služeb: domovská stránka a nejvýš dvě podstránky
(kariéra, o nás / kontakt), pak regulární výrazy nad textem. Výsledek je
seznam signálů s důkazem (úryvek textu a adresa stránky), IČO, telefony
a obecné e-maily, které firma sama zveřejňuje.

Stahování jde přes ``sellbird.public_http`` (jen veřejné weby, kontrola
každé adresy a přesměrování), stejně jako Sellbirdův vlastní profiler.
"""

from __future__ import annotations

import html as html_lib
import re
import unicodedata
from dataclasses import dataclass
from typing import Awaitable, Callable
from urllib.parse import urljoin, urlparse

# fetch(url) -> (http_status, html). 0 = nedostupné.
Fetch = Callable[[str], Awaitable[tuple[int, str]]]

MAX_HTML = 1_500_000


def bez_diakritiky(text: str) -> str:
    return "".join(c for c in unicodedata.normalize("NFKD", text)
                   if not unicodedata.combining(c))


@dataclass(frozen=True)
class Signal:
    kod: str
    popis: str          # co to znamená, česky, do seznamu k volání
    vaha: int
    vzor: re.Pattern    # hledá se v textu bez diakritiky, malými písmeny


def _re(pattern: str) -> re.Pattern:
    return re.compile(pattern, re.IGNORECASE)


# Značky a systémy MaR, které se v Česku běžně potkávají. Podle nalezené
# značky se dá říct konkrétně, s čím pomůžeme.
ZNACKY_MAR = (
    "siemens desigo", "desigo", "honeywell", "sauter", "johnson controls", "metasys",
    "ecostruxure", "schneider electric", "domat", "teco", "amit", "distech", "trend controls",
    "beckhoff", "wago", "loytec", "priva", "kieback", "regin", "elvaco", "mervis", "foxtrot",
)

SIGNALY = (
    Signal("NABOR_TECHNIKA", "hledají technika (MaR, údržba, elektro): chybí jim kapacita", 30,
           _re(r"(?:hledame|prijmeme|nabizime praci|volna mista|volne pozice|kariera|pracovni pozice)"
               r"[^.]{0,160}?(?:technik[a-z]* mar|technik[a-z]* udrzby|udrzbar|servisni technik|"
               r"elektrikar|elektrotechnik|energetik|spravce budov|facility manager|technik budov|"
               r"technik[a-z]* tzb|technik[a-z]* vzt)"
               r"|(?:technik[a-z]* mar|technik[a-z]* udrzby|udrzbar|energetik|spravce budov|"
               r"facility manager|technik budov)[^.]{0,80}?(?:hledame|prijmeme|nastup|"
               r"pracovni pomer|nabizime)")),
    Signal("REKONSTRUKCE", "píšou o rekonstrukci, modernizaci nebo stavbě: chystá se projekt", 25,
           _re(r"rekonstrukc[a-z]*|modernizac[a-z]*|revitalizac[a-z]*|nov[a-z]* budov[a-z]*|"
               r"vystavb[a-z]*|pristavb[a-z]*|novy areal|nov[a-z]* hal[a-z]*|nov[a-z]* sidl[a-z]*|"
               r"kolaudac[a-z]*")),
    Signal("MAR_SYSTEM", "mají systém MaR: servis, úpravy a rozšíření", 20,
           _re(r"\b(?:" + "|".join(re.escape(z) for z in ZNACKY_MAR) + r")\b|mereni a regulac[a-z]*|"
               r"system[a-z]* rizeni budov[a-z]*|\bbms\b|\bscada\b|dispecink[a-z]*")),
    Signal("USPORY_ENERGIE", "řeší úspory energie: regulace je nejlevnější úspora", 15,
           _re(r"uspor[a-z]* energi[a-z]*|energetick[a-z]* management|energetick[a-z]* audit|"
               r"\bpenb\b|iso 50001|snizovani spotreby|spotreb[a-z]* energi[a-z]*|dekarbonizac[a-z]*|"
               r"uhlikov[a-z]* stop[a-z]*|\besg\b")),
    Signal("DOTACE", "zmiňují dotace (OP TAK, Modernizační fond, NZÚ): mají na projekt peníze", 10,
           _re(r"\bop tak\b|modernizacni fond|nova zelena usporam|\bdotac[a-z]*|\bnpo\b|"
               r"narodni plan obnovy")),
    Signal("TECHNOLOGIE_BUDOVY", "mají vzduchotechniku, chlazení nebo vytápění, které se dá regulovat", 10,
           _re(r"vzduchotechni[a-z]*|rekuperac[a-z]*|klimatizac[a-z]*|chlazeni|tepeln[a-z]* cerpadl[a-z]*|"
               r"kotelna|kotelny|vymenikov[a-z]* stanic[a-z]*|predavac[a-z]* stanic[a-z]*|"
               r"fotovoltai[a-z]*|\bvzt\b|\btzb\b")),
)

SKORE_TELEFON = 10
MAX_SKORE = 100

_ICO_RE = re.compile(r"\bI[CČ]\s*O?\s*[:.]?\s*((?:\d\s?){7}\d)\b", re.IGNORECASE)
_TEL_RE = re.compile(r"(?<![\d+])(?:\+?420[\s ]?)?([2-9]\d{2})[\s ]?(\d{3})[\s ]?(\d{3})(?!\d)")
_EMAIL_RE = re.compile(r"[a-z0-9][a-z0-9._%+\-]{0,63}@[a-z0-9\-]+(?:\.[a-z0-9\-]+)*\.[a-z]{2,24}",
                       re.IGNORECASE)
_OBECNE_SCHRANKY = ("info", "kontakt", "office", "obchod", "servis", "recepce", "sekretariat",
                    "podatelna", "technik", "udrzba", "provoz", "sprava", "objednavky", "poptavky")

_PODSTRANKY = (
    ("kariera", re.compile(r"kariera|prace|volna-?mista|volne-?pozice|nabidka-?prace|zamestnani|jobs?|careers?")),
    ("o_nas", re.compile(r"o-?nas|o-?firme|o-?spolecnosti|kontakt|kontakty|historie|profil|areal|budova")),
)


def ico_je_platne(ico: str) -> bool:
    """Kontrolní součet IČO (modulo 11)."""
    if not re.fullmatch(r"\d{8}", ico):
        return False
    soucet = sum(int(c) * v for c, v in zip(ico[:7], range(8, 1, -1)))
    zbytek = soucet % 11
    kontrola = 1 if zbytek == 0 else 0 if zbytek == 1 else 11 - zbytek
    return kontrola == int(ico[7])


def najdi_ico(text: str) -> str:
    for m in _ICO_RE.finditer(text):
        ico = re.sub(r"\s", "", m.group(1))
        if ico_je_platne(ico):
            return ico
    return ""


def najdi_telefony(text: str) -> list[str]:
    out = []
    for m in _TEL_RE.finditer(text):
        cislo = f"+420 {m.group(1)} {m.group(2)} {m.group(3)}"
        if cislo not in out:
            out.append(cislo)
    return out[:3]


def najdi_obecne_emaily(text: str, domena: str) -> list[str]:
    """Jen obecné schránky (info@, servis@…) na doméně firmy, nikdy osobní."""
    out = []
    domena = (domena or "").lower().removeprefix("www.")
    for m in _EMAIL_RE.finditer(text):
        adresa = m.group(0).lower().rstrip(".")
        jmeno, _, dom = adresa.partition("@")
        if domena and not (dom == domena or dom.endswith("." + domena)):
            continue
        if jmeno in _OBECNE_SCHRANKY and adresa not in out:
            out.append(adresa)
    return out[:3]


def text_stranky(html: str) -> str:
    html = re.sub(r"(?is)<(script|style|noscript|svg)\b.*?</\1>", " ", html or "")
    html = re.sub(r"(?s)<!--.*?-->", " ", html)
    html = re.sub(r"(?i)<br\s*/?>|</(?:p|div|li|h[1-6]|tr|section)>", ". ", html)
    text = html_lib.unescape(re.sub(r"(?s)<[^>]+>", " ", html))
    return re.sub(r"\s+", " ", text).strip()


def _odkazy(html: str, url: str) -> dict[str, str]:
    """Nejlepší podstránka pro každý typ (kariéra, o nás), jen ze stejného webu."""
    zaklad = urlparse(url)
    nalez: dict[str, str] = {}
    for m in re.finditer(r'(?is)<a\b[^>]*?href\s*=\s*["\']([^"\'#]+)["\'][^>]*>(.*?)</a>', html or ""):
        href = html_lib.unescape(m.group(1)).strip()
        if href.lower().startswith(("mailto:", "tel:", "javascript:")):
            continue
        cil = urljoin(url, href).split("#")[0]
        p = urlparse(cil)
        if p.scheme not in ("http", "https") or \
                p.netloc.lower().removeprefix("www.") != zaklad.netloc.lower().removeprefix("www."):
            continue
        if re.search(r"(?i)\.(?:pdf|jpe?g|png|gif|zip|docx?)$", p.path):
            continue
        popis = bez_diakritiky(re.sub(r"(?s)<[^>]+>", " ", m.group(2))).lower()
        cesta = bez_diakritiky(p.path).lower()
        for typ, vzor in _PODSTRANKY:
            if typ not in nalez and (vzor.search(cesta) or vzor.search(popis.replace(" ", "-"))):
                nalez[typ] = cil
    return nalez


def _uryvek(text: str, start: int, end: int) -> str:
    a, b = max(0, start - 60), min(len(text), end + 60)
    return ("…" if a else "") + text[a:b].strip() + ("…" if b < len(text) else "")


def vyhodnot(stranky: list[tuple[str, str]], domena: str = "") -> dict:
    """Signály, IČO a kontakty z textu stránek [(url, text)]."""
    signaly, ico, telefony, emaily = [], "", [], []
    for url, text in stranky:
        ascii_text = bez_diakritiky(text).lower()
        ico = ico or najdi_ico(text)
        telefony += [t for t in najdi_telefony(text) if t not in telefony]
        emaily += [e for e in najdi_obecne_emaily(text, domena) if e not in emaily]
        for s in SIGNALY:
            if any(x["kod"] == s.kod for x in signaly):
                continue
            m = s.vzor.search(ascii_text)
            if not m:
                continue
            # bez_diakritiky zachovává délku jen pro text bez složených znaků,
            # proto úryvek bereme z původního textu přes stejné pozice jen
            # když délky sedí, jinak z verze bez diakritiky.
            zdroj = text if len(text) == len(ascii_text) else ascii_text
            hodnota = m.group(0)
            signaly.append({"kod": s.kod, "popis": s.popis, "hodnota": hodnota,
                            "dukaz": _uryvek(zdroj, m.start(), m.end()), "url": url,
                            "vaha": s.vaha})
    skore = sum(s["vaha"] for s in signaly) + (SKORE_TELEFON if telefony else 0)
    return {"signaly": signaly, "ico": ico, "telefony": telefony[:3], "emaily": emaily[:3],
            "skore": min(skore, MAX_SKORE)}


async def skenuj_firmu(website: str, domena: str, fetch: Fetch) -> dict:
    """Domovská stránka + nejvýš dvě podstránky. Selhání je výsledek, ne ticho."""
    url = website or f"https://{domena}"
    if not urlparse(url).scheme:
        url = "https://" + url
    status, html = await fetch(url)
    if not status or status >= 400 or not html:
        return {"stav": "nedostupny", "chyba": f"web neodpověděl ({status or 'bez spojení'})",
                "signaly": [], "skore": 0}
    html = html[:MAX_HTML]
    stranky = [(url, text_stranky(html))]
    for podurl in list(_odkazy(html, url).values())[:2]:
        s, h = await fetch(podurl)
        if s and s < 400 and h:
            stranky.append((podurl, text_stranky(h[:MAX_HTML])))
    vysledek = vyhodnot(stranky, domena or urlparse(url).netloc)
    vysledek["stav"] = "ok"
    vysledek["chyba"] = ""
    return vysledek


def http_fetch(timeout: float = 15.0) -> tuple[Fetch, Callable[[], Awaitable[None]]]:
    """Výchozí stahování přes Sellbirdův bezpečný klient. Vrací (fetch, zavřít)."""
    from sellbird.public_http import public_http_client

    client = public_http_client(timeout=timeout, headers={
        "User-Agent": "Mozilla/5.0 (compatible; INNTEO-MaR-sken/1.0)",
        "Accept-Language": "cs,en;q=0.5"})

    async def fetch(url: str) -> tuple[int, str]:
        try:
            r = await client.get(url)
        except Exception:
            return 0, ""
        ctype = r.headers.get("content-type", "")
        if "html" not in ctype and "text" not in ctype:
            return r.status_code, ""
        return r.status_code, r.text

    return fetch, client.aclose
