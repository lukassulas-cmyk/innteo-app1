#!/usr/bin/env python3
"""
beats.py - z českého scénáře reelu udělá časový rozpis záběrů.

Inspirováno beats.py z instagram-agent-skill (Jake Schincariol, MIT),
upraveno pro češtinu: diakritika, české pomocné slovo, smyčka hledaná přes
kořeny slov (čeština skloňuje – „filtr“ / „filtry“ / „filtrů“).

Jeden řádek scénáře = jeden záběr. Odhad času je z počtu slov a tempa řeči
(výchozí 150 slov/min; změř si vlastní tempo a dej --wpm).

Použití
  python3 beats.py scenar.txt
  python3 beats.py scenar.txt --target 30 --wpm 140
  python3 beats.py scenar.txt --json
"""

import argparse
import json
import re
import sys

WORD_RE = re.compile(r"[0-9A-Za-zÀ-ž%€³²°]+(?:[-'][0-9A-Za-zÀ-ž]+)*")
SENT_RE = re.compile(r"[^.!?]+[.!?]*")
CONCRETE_RE = re.compile(r"\d|\b(?:kW|kWh|MWh|m³|m3|°C|Pa|Kč|ppm|dB)\b|%")
UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ"
STOP = {"a", "i", "o", "u", "v", "ve", "na", "s", "se", "z", "ze", "k", "ke", "do", "od",
        "po", "pro", "při", "za", "že", "to", "ten", "ta", "je", "jsou", "byl", "byla",
        "bylo", "jsem", "jsme", "není", "ale", "nebo", "tak", "jak", "co", "kdo", "už",
        "jen", "taky", "také", "si", "mi", "mě", "ti", "tě", "my", "vy", "on", "ona",
        "tady", "tohle", "tenhle", "tahle", "když", "pak", "teď", "aby", "by", "než"}

HOOK_WINDOW = 3.0
MAX_BEAT = 4.0
ABSTRACT_RUN = 3


def words(t):
    return WORD_RE.findall(re.sub(r"(?<=\d)[ .](?=\d{3}\b)", "", t))


def stem(w):
    w = w.lower()
    return w[:5] if len(w) > 5 else w


def is_concrete(t):
    if CONCRETE_RE.search(t):
        return True
    ws = words(t)
    return any(w[0] in UPPER and len(w) > 2 for w in ws[1:])


def tc(s):
    m, s = divmod(s, 60)
    return f"{int(m)}:{s:04.1f}"


def split_beats(raw, wps):
    beats = []
    for line in (l.strip() for l in raw.splitlines()):
        if not line:
            continue
        if len(words(line)) / wps <= MAX_BEAT * 1.5:
            beats.append(line)
            continue
        buf = ""
        for part in (p.strip() for p in SENT_RE.findall(line) if p.strip()):
            cand = (buf + " " + part).strip()
            if buf and len(words(cand)) / wps > MAX_BEAT:
                beats.append(buf)
                buf = part
            else:
                buf = cand
        if buf:
            beats.append(buf)
    return beats


def analyse(raw, wpm=150, target=None):
    wps = wpm / 60
    beats = split_beats(raw, wps)
    if not beats:
        return None
    rows, clock = [], 0.0
    for i, t in enumerate(beats):
        n = len(words(t))
        d = n / wps
        rows.append({"n": i + 1, "start": round(clock, 2), "dur": round(d, 2), "words": n,
                     "text": t, "concrete": is_concrete(t), "label": "", "flags": []})
        clock += d
    total = clock
    for r in rows:
        if r["n"] == 1 or r["start"] + r["dur"] <= HOOK_WINDOW:
            r["label"] = "HÁČEK"
    rows[-1]["label"] = "VÝZVA" if rows[-1]["label"] != "HÁČEK" else "HÁČEK/VÝZVA"
    for r in rows:
        if not r["label"] and r["start"] <= total / 2 < r["start"] + r["dur"]:
            r["label"] = "STŘED"

    notes = []
    if rows[0]["dur"] > HOOK_WINDOW:
        rows[0]["flags"].append(f"háček trvá {rows[0]['dur']:.1f} s, přes {HOOK_WINDOW:.0f} s")
        notes.append(f"Záběr 1 trvá {rows[0]['dur']:.1f} s. Zkrať na max {int(HOOK_WINDOW * wps)} slov, "
                     "jinak háček dorazí, až když je rozhodnuto.")
    if not rows[0]["concrete"]:
        notes.append("Záběr 1 nemá číslo, jednotku ani jméno. Háčky bez něčeho ověřitelného se odscrollují.")
    long_b = [r["n"] for r in rows if r["dur"] > MAX_BEAT]
    for r in rows:
        if r["dur"] > MAX_BEAT:
            r["flags"].append(f"{r['dur']:.1f} s na jednom záběru")
    if long_b:
        notes.append(f"Záběr(y) {', '.join(map(str, long_b))} přes {MAX_BEAT:.0f} s. Rozděl větu, "
                     "nebo uvnitř změň obraz. Statický záběr = odchod diváka.")
    run, start = 0, None
    for r in rows:
        if not r["concrete"]:
            run += 1
            start = start or r["n"]
            if run == ABSTRACT_RUN:
                notes.append(f"Záběry {start}–{r['n']} nemají nic konkrétního. Dej do jednoho číslo, "
                             "jednotku, název nebo cenu.")
        else:
            run, start = 0, None
    first = {stem(w) for w in words(rows[0]["text"]) if w.lower() not in STOP and len(w) > 2}
    last_words = [w for w in words(rows[-1]["text"]) if w.lower() not in STOP and len(w) > 2]
    loop = sorted({w.lower() for w in last_words if stem(w) in first})
    if len(rows) > 1 and loop:
        notes.append(f"Smyčka: poslední záběr opakuje „{', '.join(loop[:3])}“ z háčku. "
                     "Druhé přehrání je dosah zdarma.")
    elif len(rows) > 1:
        notes.append("Bez smyčky. Poslední záběr nesdílí slovo s háčkem, video končí naplocho. "
                     "Zopakuj jedno slovo ze záběru 1.")
    if target:
        delta = total - target
        if abs(delta) <= target * 0.1:
            notes.append(f"Délka sedí ({total:.1f} s proti {target:g} s).")
        elif delta > 0:
            notes.append(f"{delta:.1f} s přes cíl. Škrtni asi {int(delta * wps)} slov.")
        else:
            notes.append(f"{-delta:.1f} s pod cílem. Přidej {int(-delta * wps)} slov, nebo natoč kratší. "
                         "Kratší bývá lepší.")
    return {"wpm": wpm, "target": target, "total_seconds": round(total, 1),
            "total_words": sum(r["words"] for r in rows), "beats": rows, "notes": notes}


def render(a):
    head = (f"ROZPIS ZÁBĚRŮ · {a['total_words']} slov · ~{a['total_seconds']:.1f} s při "
            f"{a['wpm']:g} sl./min" + (f" · cíl {a['target']:g} s" if a["target"] else ""))
    print("\n" + head + "\n" + "=" * max(len(head), 72))
    for r in a["beats"]:
        lab = f"{r['label']:<12}" if r["label"] else " " * 12
        print(f"  {tc(r['start'])}  {r['dur']:4.1f}s  {lab}{r['text']}")
        for f in r["flags"]:
            print(f"  {'':>6}  {'':>5}  {'':<12}^ {f}")
    print("-" * max(len(head), 72))
    for n in a["notes"]:
        print(f"  - {n}")
    print()


def main():
    ap = argparse.ArgumentParser(description="Časový rozpis reelu.")
    ap.add_argument("input", nargs="?", default="-")
    ap.add_argument("--wpm", type=float, default=150)
    ap.add_argument("--target", type=float)
    ap.add_argument("--json", action="store_true")
    a = ap.parse_args()
    raw = sys.stdin.read() if a.input == "-" else open(a.input, encoding="utf-8").read()
    res = analyse(raw, a.wpm, a.target)
    if not res:
        print("prázdný scénář", file=sys.stderr)
        sys.exit(2)
    print(json.dumps(res, ensure_ascii=False, indent=2)) if a.json else render(res)


if __name__ == "__main__":
    main()
