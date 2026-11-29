#!/usr/bin/env python3
"""
hook.py - ohodnotí české háčky (první věta reelu) pěti kontrolami.

Inspirováno hookscore.py z instagram-agent-skill (Jake Schincariol, MIT),
přepsáno pro češtinu a obor TZB (jednotky, technické pojmy, české zahajovací
fráze).

Poctivě: autor originálu změřil, že takové hodnocení dobře odhalí ŠPATNÉ
háčky, ale neumí vybrat vítěze mezi dvěma slušnými. Použij ho k vyřazení
slabých, pak věř grafu udržení diváků.

Použití
  python3 hook.py hooky.txt            # jeden háček na řádek, seřadí je
  python3 hook.py --hook "jedna věta"  # detail jednoho háčku
  python3 hook.py hooky.txt --json
"""

import argparse
import json
import re
import statistics
import sys

WORD_RE = re.compile(r"[0-9A-Za-zÀ-ž$%€³²°]+(?:[-'][0-9A-Za-zÀ-ž]+)*")
NUMBER_RE = re.compile(r"\d[\d\s.,]*\s?(?:%|Kč|tis\.|mil\.|kW|kWh|MWh|m³/h|m3/h|°C|Pa|let|dní|hodin|minut|h|min|s)?", re.I)
UNIT_RE = re.compile(r"\b(?:kW|kWh|MWh|m³|m3|°C|Pa|Kč|ppm|dB|l/s)\b|%|°", re.I)
UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ"

SPOKEN_NUMBERS = {
    "jeden", "jedna", "jedno", "dva", "dvě", "tři", "čtyři", "pět", "šest", "sedm",
    "osm", "devět", "deset", "dvacet", "třicet", "padesát", "sto", "stovky", "tisíc",
    "tisíce", "milion", "miliony", "milionů", "polovina", "polovinu", "dvakrát",
    "třikrát", "první", "jediný", "jediná", "jediné", "nula", "nulu",
}
TECH = {
    "vzt", "rekuperace", "rekuperaci", "mar", "regulace", "regulaci", "čidlo", "čidla",
    "dispečink", "bacnet", "modbus", "vav", "fcu", "jednotka", "jednotku", "filtr",
    "filtry", "kolaudace", "kolaudaci", "penb", "klimatizace", "chlazení", "topení",
    "vytápění", "čerpadlo", "kotelna", "ventilátor", "potrubí", "co2", "bms", "scada",
    "ekvitermní", "servis", "revize", "vícenáklady", "vícenáky", "faktura", "fakturu",
}
STAKES = {
    "chyba", "chyby", "chybu", "chyb", "stálo", "stojí", "stál", "stála", "ztráta",
    "ztratili", "přišli", "nikdo", "nikdy", "přestaň", "nedělej", "problém", "problémy",
    "porucha", "poruchy", "reklamace", "pokuta", "pokuty", "zbytečně", "platíte",
    "platíš", "špatně", "nefunguje", "nefungovala", "riziko", "havárie", "drahé", "drahá",
    "draze", "průšvih", "selhala", "selhal", "neřekne", "neříká", "pozor", "naopak",
    "nepotřebuješ", "nepotřebujete", "místo", "konec", "zdarma", "ušetřit", "ušetří",
    "ušetřili", "úspora", "dusno", "táhne", "hluk", "plíseň", "zima", "horko",
}
WEAK_OPENERS = ["ahoj", "dobrý den", "zdravím", "čau", "nazdar", "takže", "no tak", "no",
                "dneska bych", "dnes bych", "chtěl bych", "chtěla bych", "v tomto", "v dnešním",
                "jmenuju se", "jmenuji se", "jsem lukáš", "my jsme", "vítejte"]
IMPERATIVES = {"přestaň", "přestaňte", "nedělej", "nedělejte", "ulož", "uložte", "podívej",
               "podívejte", "koukni", "koukněte", "zkus", "zkuste", "zkontroluj",
               "zkontrolujte", "pozor", "ukradni", "ukradněte", "spočítej", "napiš",
               "zapomeň", "vypni", "otevři"}
DEALBREAKERS = [
    (re.compile(r"(?i)^\s*(ahoj|dobrý den|zdravím|čau|nazdar|vítejte)\b"),
     "Pozdrav. Nikdo nepřišel do feedu, aby ho někdo zdravil."),
    (re.compile(r"(?i)\bv (tomto|dnešním) (videu|reelu|příspěvku)\b"),
     "„V tomto videu…“ – úvod místo obsahu."),
    (re.compile(r"(?i)\b(zastav|přestaň) (scrollovat|scrollování|scrolovat)|zastav scrollování"),
     "„Zastav scrollování“ – kdo si o pozornost říká, nezasloužil si ji."),
    (re.compile(r"^\s*#"), "Začíná hashtagem."),
    (re.compile(r"^\s*[\U0001F300-\U0001FAFF☀-➿]"), "Začíná emoji."),
]


def clamp(x):
    return max(0.0, min(100.0, x))


def words(t):
    return WORD_RE.findall(t)


def low(t):
    return [w.lower() for w in words(t)]


def check_length(t):
    n = len(words(t))
    secs = n / 2.4          # ~145 slov/min, čeština
    chars = len(t.strip())
    if 5 <= n <= 12:
        s = 100.0
    elif n < 5:
        s = 100 - (5 - n) * 20
    else:
        s = 100 - (n - 12) * 11
    if chars > 70:
        s -= 12
    return clamp(s), f"{n} slov, {chars} znaků, ~{secs:.1f} s řeči (ideál 5–12 slov)"


def propers(t):
    ws = words(t)
    return [w for w in ws[1:] if w[0] in UPPER and not w.isupper() and len(w) > 2]


def check_specificity(t):
    nums = [n.strip() for n in NUMBER_RE.findall(t) if n.strip() and any(c.isdigit() for c in n)]
    lw = low(t)
    spoken = [w for w in lw if w in SPOKEN_NUMBERS]
    tech = [w for w in lw if w in TECH] + [w for w in words(t) if w.isupper() and len(w) >= 2]
    units = UNIT_RE.findall(t)
    pr = propers(t)
    hits = len(nums) + len(spoken) + len(pr) + len(units) + min(len(tech), 2) * 0.5
    s = 15.0 if hits == 0 else clamp(45 + hits * 25)
    found = ", ".join((nums + spoken + pr + tech)[:4])
    return s, f"{hits:g} konkrétních prvků" + (f": {found}" if found else " – žádné číslo, jednotka ani jméno")


def check_stakes(t):
    lw = low(t)
    m = sorted({w for w in lw if w in STAKES})
    if re.search(r"\d\s?(?:Kč|tis|mil)", t):
        m.append("cena")
    s = {0: 20.0, 1: 70.0}.get(len(m), 100.0)
    return s, f"{len(m)} znaků napětí" + (f": {', '.join(m[:4])}" if m else " – nic tu není v sázce")


def check_frontload(t):
    ws = words(t)
    if not ws:
        return 0.0, "prázdné"
    lw = [w.lower() for w in ws]
    head = " ".join(lw[:3])
    pen, weak = 0, None
    for w in WEAK_OPENERS:
        if head.startswith(w + " ") or head == w or lw[0] == w:
            pen, weak = 30, w
            break
    pay = None
    for i, w in enumerate(ws):
        lwi = w.lower()
        if (lwi in STAKES or lwi in SPOKEN_NUMBERS or lwi in TECH or any(c.isdigit() for c in w)
                or (i and w[0] in UPPER and not w.isupper())):
            pay = i
            break
    if pay is None:
        base, where = 30.0, "nikde žádné nosné slovo"
    elif pay <= 3:
        base, where = 100.0, f"nosné slovo na pozici {pay + 1}"
    elif pay <= 6:
        base, where = 70.0, f"nosné slovo na pozici {pay + 1}, posuň dopředu"
    else:
        base, where = 40.0, f"nosné slovo na pozici {pay + 1}, pozdě"
    return clamp(base - pen), where + (f"; slabý začátek „{weak}“" if weak else "")


def check_address(t):
    lw = low(t)
    you = {"ty", "tě", "ti", "tebe", "tobě", "tvůj", "tvoje", "tvoji", "tvá", "tvé", "tvých",
           "vy", "vás", "vám", "váš", "vaše", "vaši", "vašich", "máš", "děláš", "platíš",
           "nepotřebuješ", "víš", "chceš", "máte", "děláte", "platíte", "víte", "chcete"}
    if any(w in you for w in lw):
        return 100.0, "mluví k divákovi"
    if lw and lw[0] in IMPERATIVES:
        return 90.0, f"rozkazovací začátek („{lw[0]}“)"
    if re.search(r"(?i)\b(projektanti|správci|developeři|investoři|technici|servisáci)\b", t):
        return 90.0, "oslovuje konkrétní skupinu"
    if any(w in {"já", "jsem", "my", "jsme", "náš", "naše", "nás", "nám", "mně", "mi"} for w in lw):
        return 70.0, "první osoba, divák nikde"
    return 35.0, "třetí osoba, nikdo v místnosti"


CHECKS = ["DÉLKA", "KONKRÉTNOST", "NAPĚTÍ", "ZAČÁTEK", "OSLOVENÍ"]


def run(t):
    r = {"DÉLKA": check_length(t), "KONKRÉTNOST": check_specificity(t),
         "NAPĚTÍ": check_stakes(t), "ZAČÁTEK": check_frontload(t), "OSLOVENÍ": check_address(t)}
    flags = [msg for rx, msg in DEALBREAKERS if rx.search(t)]
    sc = [r[c][0] for c in CHECKS]
    overall = clamp(statistics.mean(sc) * 0.6 + min(sc) * 0.4 - len(flags) * 15)
    verdict = "SILNÝ" if overall >= 70 and min(sc) >= 55 and not flags else (
        "OK" if overall >= 50 else "SLABÝ")
    return r, overall, verdict, flags


def main():
    ap = argparse.ArgumentParser(description="Hodnocení českých háčků.")
    ap.add_argument("input", nargs="?", default=None)
    ap.add_argument("--hook")
    ap.add_argument("--json", action="store_true")
    a = ap.parse_args()
    if a.hook:
        lines = [a.hook]
    else:
        src = sys.stdin if a.input in (None, "-") else open(a.input, encoding="utf-8")
        lines = [l.strip() for l in src.read().splitlines() if l.strip()]
    rows = []
    for t in lines:
        r, o, v, f = run(t)
        weakest = min(CHECKS, key=lambda c: r[c][0])
        rows.append({"hook": t, "score": round(o, 1), "verdict": v, "flags": f,
                     "weakest": weakest,
                     "checks": {c: {"score": round(r[c][0], 1), "detail": r[c][1]} for c in CHECKS}})
    rows.sort(key=lambda x: -x["score"])
    if a.json:
        print(json.dumps(rows, ensure_ascii=False, indent=2))
        return
    if len(rows) == 1:
        x = rows[0]
        print(f"\nHÁČEK  „{x['hook']}“\n" + "=" * 70)
        for c in CHECKS:
            s = x["checks"][c]
            print(f"  {c:<12} {s['score']:5.1f}   {s['detail']}")
        print("-" * 70 + f"\n  CELKEM {x['score']:5.1f}  {x['verdict']}")
        for f in x["flags"]:
            print(f"  ✗ {f}")
        print()
        return
    print("\nPOŘADÍ HÁČKŮ\n" + "=" * 78)
    for i, x in enumerate(rows):
        mark = "->" if i == 0 else "  "
        print(f"{mark} {x['score']:5.1f} {x['verdict']:<6} {x['hook'][:62]}")
        print(f"        nejslabší: {x['weakest']} ({x['checks'][x['weakest']]['score']:.0f})")
        for f in x["flags"]:
            print(f"        ✗ {f}")
    print()


if __name__ == "__main__":
    main()
