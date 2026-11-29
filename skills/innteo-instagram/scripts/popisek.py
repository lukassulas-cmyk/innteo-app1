#!/usr/bin/env python3
"""
popisek.py - zkontroluje český popisek a ukáže, co přesně ukáže feed před „… více“.

Inspirováno caption.py z instagram-agent-skill (Jake Schincariol, MIT),
upraveno pro češtinu: české výzvy k akci, hashtagy s diakritikou, jednotky.

Hranice 125 znaků je přibližná (závisí na zařízení a zalomení), proto nech rezervu.

Použití
  python3 popisek.py popisek.txt
  python3 popisek.py popisek.txt --keywords "rekuperace,regulace VZT"
  python3 popisek.py popisek.txt --json
"""

import argparse
import json
import re
import sys
import textwrap

LIMIT = 2200
TRUNCATE = 125
HASHTAG_LIMIT = 5   # limit Instagramu od 18. 12. 2025 (dříve 30)

HASHTAG_RE = re.compile(r"(?:^|\s)(#\w+)")
MENTION_RE = re.compile(r"(?:^|\s)(@[\w.]+)")
LINK_RE = re.compile(r"https?://\S+|\bwww\.\S+|\b[\w-]+\.(?:cz|sk|com|eu|net|org|io|ai)\b(?:/\S*)?", re.I)
EMOJI_RE = re.compile(r"[\U0001F300-\U0001FAFF☀-➿←-⇿]")
CONCRETE_RE = re.compile(r"\d|\b(?:kW|kWh|MWh|m³|m3|°C|Pa|Kč|ppm|dB)\b|%")
UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ"

ASKS = [
    (re.compile(r"(?i)\b(napiš|napište|dej|dejte)\b[^.!?\n]{0,25}\b[A-Z0-9]{3,}\b"), "klíčové slovo do komentářů"),
    (re.compile(r"(?i)\b(napiš|napište)\s+(mi|nám)\b|\b(do\s+)?(DM|zpráv[yě])\b"), "DM"),
    (re.compile(r"(?i)\bulož(te)?\s+si\b"), "ulož si"),
    (re.compile(r"(?i)\b(pošli|pošlete|sdílej|sdílejte|přepošli)\b"), "pošli / sdílej"),
    (re.compile(r"(?i)\bsleduj(te)?\b"), "sleduj"),
    (re.compile(r"(?i)\bodkaz\b[^.\n]{0,15}\b(bi[ou]|profilu)\b"), "odkaz v biu"),
    (re.compile(r"(?i)\b(označ|označte|taguj|tagujte)\b"), "označ"),
    (re.compile(r"(?i)\b(zavolej|zavolejte|ozvi se|ozvěte se)\b"), "zavolej / ozvi se"),
    (re.compile(r"(?i)\b(napiš|napište)\b[^.\n]{0,20}\b(komentář|komentářů|komentářích)\b[^.\n]{0,30}\?"), "odpověz na otázku"),
]
FILLER = {"#viral", "#fyp", "#explore", "#explorepage", "#foryou", "#foryoupage",
          "#trending", "#instagood", "#love", "#follow", "#like4like", "#reels",
          "#reelsinstagram", "#viralreels", "#instadaily", "#czech", "#cz", "#czechrepublic"}


def has_concrete(t):
    if CONCRETE_RE.search(t):
        return True
    ws = re.findall(r"[A-Za-zÀ-ž]+", t)
    return any(w[0] in UPPER and len(w) > 2 and not w.isupper() for w in ws[1:])


def box(window, truncated, width=52):
    print("\n  CO UKÁŽE FEED")
    print("  +" + "-" * (width + 2) + "+")
    lines = []
    for raw in window.split("\n"):
        lines.extend(textwrap.wrap(raw, width) or [""])
    for l in lines[:8]:
        print(f"  | {l:<{width}} |")
    tail = "… více" if truncated else "(vejde se celý)"
    print("  +" + "-" * (width - len(tail)) + f" {tail} " + "+")


def analyse(text, cut=TRUNCATE, keywords=None):
    s = text.strip()
    chars = len(s)
    first = s.split("\n")[0].strip() if s else ""
    tags = HASHTAG_RE.findall(s)
    links = LINK_RE.findall(s)
    emoji = EMOJI_RE.findall(s)
    window = s[:cut]
    asks = sorted({name for rx, name in ASKS if rx.search(s)})
    if "klíčové slovo do komentářů" in asks and "odpověz na otázku" in asks:
        asks.remove("odpověz na otázku")
    filler = [t for t in tags if t.lower() in FILLER]
    keywords = [k.strip() for k in (keywords or []) if k.strip()]
    checks = []

    def add(n, st, d):
        checks.append({"check": n, "status": st, "detail": d})

    add("DÉLKA", "CHYBA" if chars > LIMIT else "OK", f"{chars} / {LIMIT} znaků")
    if not first:
        add("1. ŘÁDEK", "CHYBA", "začíná prázdným řádkem")
    elif first[0] in "#@" or EMOJI_RE.match(first):
        add("1. ŘÁDEK", "CHYBA", "začíná hashtagem, zmínkou nebo emoji – nejcennější místo bez věty")
    elif re.match(r"(?i)(ahoj|dobrý den|zdravím|čau|vítejte)\b", first):
        add("1. ŘÁDEK", "CHYBA", "začíná pozdravem")
    elif len(first) > cut:
        add("1. ŘÁDEK", "VAROVÁNÍ", f"{len(first)} znaků, feed ho utne na {cut}. OK jen pokud střih vytvoří napětí")
    else:
        add("1. ŘÁDEK", "OK", f"{len(first)} znaků, vejde se celý")
    add("KONKRÉTNÍ HÁČEK", "OK" if has_concrete(window) else "VAROVÁNÍ",
        "číslo / jednotka / jméno ve viditelné části" if has_concrete(window)
        else "nic ověřitelného před „… více“")
    if len(tags) > HASHTAG_LIMIT:
        add("HASHTAGY", "CHYBA", f"{len(tags)} – nad limitem {HASHTAG_LIMIT}. Navíc se nepočítají a blok působí zastarale")
    elif filler:
        add("HASHTAGY", "VAROVÁNÍ", f"{len(tags)}, z toho generické: {', '.join(filler[:3])}. Nic nepopisují")
    else:
        add("HASHTAGY", "OK", f"{len(tags)}" + (f": {' '.join(tags)}" if tags else ""))
    if tags and any(t in window for t in tags):
        add("UMÍSTĚNÍ TAGŮ", "VAROVÁNÍ", "hashtag ve viditelné části – plýtvání místem")
    elif tags:
        add("UMÍSTĚNÍ TAGŮ", "OK", "tagy jsou pod střihem")
    add("ODKAZY", "VAROVÁNÍ" if links else "OK",
        f"{len(links)} odkaz(ů) – v popisku nejsou klikací, dej do bia/DM" if links else "žádné mrtvé odkazy")
    if len(asks) == 1:
        add("JEDNA VÝZVA", "OK", asks[0])
    elif not asks:
        add("JEDNA VÝZVA", "VAROVÁNÍ", "žádná výzva k akci – k čemu post je?")
    else:
        add("JEDNA VÝZVA", "VAROVÁNÍ", f"{len(asks)} výzvy ({', '.join(asks)}). Dvě výzvy = žádná")
    dens = len(emoji) * 100 / max(chars, 1)
    add("EMOJI", "VAROVÁNÍ" if dens > 4 else "OK", f"{len(emoji)} emoji, {dens:.1f} na 100 znaků")
    if "—" in s or re.search(r"[\"“”]", s):
        add("TYPOGRAFIE", "VAROVÁNÍ", "anglická pomlčka — nebo uvozovky \"…\" – spusť human.py --fix")
    if keywords:
        lo = s.lower()
        found = [k for k in keywords if k.lower() in lo]
        miss = [k for k in keywords if k.lower() not in lo]
        st = "OK" if not miss else ("VAROVÁNÍ" if found else "CHYBA")
        add("HLEDANÉ FRÁZE", st, f"{len(found)}/{len(keywords)}" + (f". Chybí: {', '.join(miss)}" if miss else ""))
    fails = sum(c["status"] == "CHYBA" for c in checks)
    warns = sum(c["status"] == "VAROVÁNÍ" for c in checks)
    verdict = "OPRAVIT" if fails else ("ZKONTROLOVAT" if warns else "HOTOVO")
    return {"characters": chars, "visible": window, "truncated": chars > cut,
            "hashtags": tags, "asks": asks, "checks": checks, "verdict": verdict}


def main():
    ap = argparse.ArgumentParser(description="Kontrola českého IG popisku.")
    ap.add_argument("input", nargs="?", default="-")
    ap.add_argument("--truncate", type=int, default=TRUNCATE)
    ap.add_argument("--keywords", default="")
    ap.add_argument("--json", action="store_true")
    a = ap.parse_args()
    raw = sys.stdin.read() if a.input == "-" else open(a.input, encoding="utf-8").read()
    r = analyse(raw, a.truncate, a.keywords.split(","))
    if a.json:
        print(json.dumps(r, ensure_ascii=False, indent=2))
    else:
        print(f"\nKONTROLA POPISKU · {r['characters']} / {LIMIT} znaků · {len(r['hashtags'])} hashtagů · {len(r['asks'])} výzva/y")
        print("=" * 66)
        box(r["visible"], r["truncated"])
        print()
        for c in r["checks"]:
            print(f"  {c['status']:<9} {c['check']:<16} {c['detail']}")
        print("-" * 66 + f"\n  VERDIKT  {r['verdict']}\n")
    sys.exit(0 if r["verdict"] == "HOTOVO" else 1)


if __name__ == "__main__":
    main()
