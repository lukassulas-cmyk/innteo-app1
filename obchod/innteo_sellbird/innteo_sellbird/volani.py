"""Seznam firem k obvolání: CSV pro Excel a HTML k tisku.

Bez modelu. Pořadí podle skóre ze skenu webu, u každé firmy proč volat,
komu (jednatel z ARES, lidé z webu), na jaké číslo, a první věta hovoru
odvozená z nejsilnějšího signálu. Firmy na seznamu "nekontaktovat"
(compliance.do_not_contact v sellbird.yaml) se vynechají.
"""

from __future__ import annotations

import csv
import html
from datetime import date
from pathlib import Path

# Typ budovy z kategorie OpenStreetMap, pro úvodní větu bez signálu.
TYP_BUDOVY = {
    "hotel": "hotely", "school": "školy", "hospital": "nemocnice", "clinic": "zdravotnická zařízení",
    "social_facility": "domovy pro seniory", "townhall": "obecní a městské úřady",
    "sports_centre": "sportovní haly", "water_park": "aquaparky a bazény",
    "property_management": "správce budov", "estate_agent": "správce nemovitostí",
    "construction_company": "stavební firmy", "builder": "stavební firmy", "hvac": "firmy z oboru TZB",
    "electrician": "elektro firmy", "plumber": "topenáře a instalatéry", "mall": "obchodní centra",
    "supermarket": "prodejny", "works": "výrobní závody", "data_center": "datová centra",
}


ZNACKY_HEZKY = {
    "siemens desigo": "Siemens Desigo", "desigo": "Siemens Desigo", "honeywell": "Honeywell",
    "sauter": "Sauter", "johnson controls": "Johnson Controls", "metasys": "Johnson Controls Metasys",
    "ecostruxure": "Schneider EcoStruxure", "schneider electric": "Schneider Electric",
    "domat": "Domat", "teco": "Teco", "amit": "AMiT", "distech": "Distech",
    "trend controls": "Trend", "beckhoff": "Beckhoff", "wago": "WAGO", "loytec": "LOYTEC",
    "priva": "Priva", "kieback": "Kieback&Peter", "regin": "Regin", "elvaco": "Elvaco",
    "mervis": "Mervis", "foxtrot": "Tecomat Foxtrot",
}


def _signal(firma: dict, kod: str) -> dict | None:
    return next((s for s in firma.get("signaly") or [] if s.get("kod") == kod), None)


def uvodni_veta(firma: dict) -> str:
    """První věta hovoru podle nejsilnějšího signálu. Krátká, konkrétní, bez frází."""
    s = _signal(firma, "NABOR_TECHNIKA")
    if s:
        return ("Dobrý den, na webu hledáte technika na údržbu a technologie. Než místo obsadíte, "
                "můžeme převzít servis a dohled nad regulací. Kdo u vás tohle teď má na starosti?")
    s = _signal(firma, "REKONSTRUKCE")
    if s:
        return ("Dobrý den, na webu zmiňujete rekonstrukci nebo novou stavbu. Právě tehdy se "
                "rozhoduje, jak bude budova regulovat topení a vzduchotechniku, a to pak roky "
                "ovlivňuje účty za energie. Kdo u vás řeší technologie?")
    s = _signal(firma, "MAR_SYSTEM")
    if s:
        znacka = ZNACKY_HEZKY.get(s.get("hodnota", "").strip().lower())
        system = f"systémem {znacka}" if znacka else "systémem řízení budovy"
        return (f"Dobrý den, vidím, že pracujete se {system}. Děláme servis a úpravy "
                "regulace, časové programy, alarmy, napojení dalších zařízení. "
                "Kdo se vám teď stará o nastavení?")
    s = _signal(firma, "USPORY_ENERGIE")
    if s:
        return ("Dobrý den, na webu píšete o úsporách energie. Nejrychlejší úspora bývá v nastavení "
                "regulace vytápění a vzduchotechniky, často bez investice. "
                "Můžu se zdarma podívat na vaše časové programy a teploty?")
    s = _signal(firma, "DOTACE")
    if s:
        return ("Dobrý den, zmiňujete dotace. K projektům na úspory energie patří měření a regulace "
                "a jde to do dotace zahrnout. Chystáte něco takového?")
    s = _signal(firma, "TECHNOLOGIE_BUDOVY")
    if s:
        return ("Dobrý den, máte vzduchotechniku a vytápění, které se dá řídit chytřeji. "
                "Děláme servis a nastavení regulace. Kdo u vás má na starosti technologie budovy?")
    typ = TYP_BUDOVY.get((firma.get("industry") or "").strip().lower(), "budovy")
    return (f"Dobrý den, děláme servis vytápění, vzduchotechniky a regulace pro {typ} v okolí. "
            "Kdo u vás má na starosti technologie budovy?")


def proc_volat(firma: dict) -> str:
    duvody = [s.get("popis", "") for s in firma.get("signaly") or []]
    return "; ".join(d for d in duvody if d) or "bez signálu z webu"


def komu(firma: dict) -> str:
    lide = [f"{j['jmeno']} ({j.get('funkce') or 'statutár'}, ARES)"
            for j in firma.get("jednatele") or [] if j.get("jmeno")]
    for k in firma.get("kontakty") or []:
        jmeno = " ".join(x for x in (k.get("first_name"), k.get("last_name")) if x)
        if jmeno and not any(jmeno in x for x in lide):
            lide.append(f"{jmeno}" + (f" ({k['title']}, web)" if k.get("title") else " (web)"))
    return "; ".join(lide[:4])


def telefony(firma: dict) -> str:
    cisla = [c for c in [firma.get("phone") or ""] + list(firma.get("telefony") or []) if c]
    for k in firma.get("kontakty") or []:
        if k.get("phone"):
            cisla.append(k["phone"])
    vidno, out = set(), []
    for c in cisla:
        klic = "".join(ch for ch in c if ch.isdigit())[-9:]
        if klic and klic not in vidno:
            vidno.add(klic)
            out.append(c)
    return ", ".join(out[:3])


def _dukazy(firma: dict) -> str:
    return " | ".join(f"{s.get('dukaz', '')} ({s.get('url', '')})" for s in firma.get("signaly") or [])


def _nekontaktovat(firma: dict, blokovane: list[str]) -> bool:
    dom = (firma.get("domain") or "").lower().removeprefix("www.")
    if not dom:
        return False
    for b in blokovane:
        b = b.lower().strip().removeprefix("@")
        if "@" in b:
            b = b.rsplit("@", 1)[1]
        if b and (dom == b or dom.endswith("." + b)):
            return True
    return False


def sestav_seznam(firmy: list[dict], *, min_skore: int = 0, jen_s_telefonem: bool = False,
                  blokovane: list[str] | None = None, limit: int = 0) -> list[dict]:
    radky = []
    for f in firmy:
        if f["skore"] < min_skore or _nekontaktovat(f, blokovane or []):
            continue
        tel = telefony(f)
        if jen_s_telefonem and not tel:
            continue
        ico = f.get("ico") or ""
        radky.append({
            "skore": f["skore"],
            "firma": f.get("ares_nazev") or f.get("name") or "",
            "obor": f.get("industry") or "",
            "mesto": f.get("location") or "",
            "telefon": tel,
            "komu": komu(f),
            "proc_volat": proc_volat(f),
            "uvodni_veta": uvodni_veta(f),
            "web": f.get("website") or (f"https://{f['domain']}" if f.get("domain") else ""),
            "email_obecny": ", ".join(f.get("emaily") or []),
            "ico": ico,
            "sidlo": f.get("ares_adresa") or "",
            "rejstrik": (f"https://or.justice.cz/ias/ui/rejstrik-$firma?ico={ico}" if ico else ""),
            "dukazy": _dukazy(f),
        })
    radky.sort(key=lambda r: (-r["skore"], not r["telefon"], r["firma"].lower()))
    return radky[:limit] if limit else radky


SLOUPCE = (
    ("skore", "Skóre"), ("firma", "Firma"), ("obor", "Obor"), ("mesto", "Město"),
    ("telefon", "Telefon"), ("komu", "Komu volat"), ("proc_volat", "Proč volat"),
    ("uvodni_veta", "První věta"), ("web", "Web"), ("email_obecny", "Obecný e-mail"),
    ("ico", "IČO"), ("sidlo", "Sídlo (ARES)"), ("rejstrik", "Obchodní rejstřík"),
    ("dukazy", "Důkazy z webu"),
)


def zapis_csv(radky: list[dict], cesta: Path) -> None:
    """Středník a BOM, aby to český Excel otevřel správně dvojklikem."""
    cesta.parent.mkdir(parents=True, exist_ok=True)
    with open(cesta, "w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f, delimiter=";")
        w.writerow([nazev for _, nazev in SLOUPCE] + ["Výsledek hovoru", "Souhlas s e-mailem"])
        for r in radky:
            w.writerow([r[k] for k, _ in SLOUPCE] + ["", ""])


def zapis_html(radky: list[dict], cesta: Path, firma_odesilatel: str = "INNTEO") -> None:
    cesta.parent.mkdir(parents=True, exist_ok=True)
    e = html.escape
    karty = []
    for i, r in enumerate(radky, 1):
        web = (f'<a href="{e(r["web"])}">{e(r["web"])}</a>' if r["web"] else "")
        rejstrik = (f' · <a href="{e(r["rejstrik"])}">rejstřík</a>' if r["rejstrik"] else "")
        tel = "".join(f'<a class="tel" href="tel:{e(t.replace(" ", ""))}">{e(t)}</a> '
                      for t in r["telefon"].split(", ") if t) or "<em>telefon nenalezen</em>"
        karty.append(f"""
<article>
  <header><span class="poradi">{i}</span><h2>{e(r["firma"])}</h2><span class="skore">{r["skore"]}</span></header>
  <p class="meta">{e(r["obor"])} · {e(r["mesto"])} · IČO {e(r["ico"] or "?")}{rejstrik}</p>
  <p><strong>Telefon:</strong> {tel}</p>
  <p><strong>Komu:</strong> {e(r["komu"] or "zjistit na recepci")}</p>
  <p><strong>Proč:</strong> {e(r["proc_volat"])}</p>
  <blockquote>{e(r["uvodni_veta"])}</blockquote>
  <p class="meta">{web}{(" · " + e(r["email_obecny"])) if r["email_obecny"] else ""}</p>
  <div class="zapis"><span>Výsledek:</span><span>Souhlas s e-mailem: ano / ne, adresa:</span></div>
</article>""")
    stranka = f"""<!doctype html>
<html lang="cs"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Volání MaR {date.today().isoformat()}</title>
<style>
:root {{ --ink:#1b2430; --muted:#5b6675; --line:#d9dee5; --accent:#d97706; --bg:#fff; }}
body {{ font: 15px/1.45 system-ui, sans-serif; color: var(--ink); background: var(--bg);
        max-width: 860px; margin: 0 auto; padding: 16px; }}
h1 {{ font-size: 22px; margin: 0 0 4px; }}
.intro {{ color: var(--muted); margin: 0 0 16px; }}
article {{ border: 1px solid var(--line); border-radius: 10px; padding: 12px 14px; margin: 0 0 12px;
           break-inside: avoid; }}
header {{ display: flex; align-items: center; gap: 10px; }}
h2 {{ font-size: 17px; margin: 0; flex: 1; }}
.poradi {{ color: var(--muted); font-variant-numeric: tabular-nums; }}
.skore {{ background: var(--accent); color: #fff; border-radius: 999px; padding: 1px 9px; font-weight: 600; }}
.meta {{ color: var(--muted); font-size: 13px; margin: 4px 0; word-break: break-word; }}
p {{ margin: 6px 0; }}
blockquote {{ margin: 8px 0; padding: 8px 12px; background: #fff7ed; border-left: 3px solid var(--accent); }}
.tel {{ font-weight: 600; margin-right: 8px; }}
.zapis {{ display: grid; gap: 18px; margin-top: 10px; color: var(--muted); font-size: 13px; }}
.zapis span {{ border-bottom: 1px dotted var(--line); padding-bottom: 14px; }}
@media print {{ body {{ max-width: none; }} a {{ color: inherit; text-decoration: none; }} }}
</style></head><body>
<h1>Volání MaR: {len(radky)} firem</h1>
<p class="intro">{e(firma_odesilatel)} · {date.today().strftime("%d. %m. %Y")}. Seřazeno podle skóre
(čím vyšší, tím víc důvodů volat). E-mail posílejte až po souhlasu v hovoru a adresu zapište
do souhlasy.txt.</p>
{"".join(karty) or "<p>Zatím žádné firmy. Spusťte sellbird discover a sellbird innteo-sken.</p>"}
</body></html>"""
    cesta.write_text(stranka, encoding="utf-8")
