#!/usr/bin/env python3
"""
human.py - vyčistí český text od strojových otisků a ohodnotí, jak lidsky zní.

Inspirováno humanize.py / detect.py z instagram-agent-skill (Jake Schincariol, MIT),
přepsáno pro češtinu: česká typografie („uvozovky“, pomlčka s mezerami), český
seznam letákových a AI frází (fraze.json).

Použití
  python3 human.py draft.txt                     # jen hodnocení a nálezy
  python3 human.py draft.txt --fix -o cisty.txt  # vyčistí a ohodnotí výsledek
  python3 human.py draft.txt --json
  cat draft.txt | python3 human.py -

Jsou to lokální heuristiky. Nevolají žádný detektor AI a nic neslibují.
"""

import argparse
import json
import os
import re
import statistics
import sys
import unicodedata

HERE = os.path.dirname(os.path.abspath(__file__))

INVISIBLE = {
    "​": "nulová mezera", "‌": "nespojovač", "‍": "spojovač",
    "⁠": "spojovač slov", "﻿": "BOM", "­": "měkký spojovník",
    "⁡": "neviditelná funkce", "⁢": "neviditelné krát",
    "⁣": "neviditelný oddělovač", "⁤": "neviditelné plus",
    "᠎": "mongolský oddělovač", "‎": "LTR značka", "‏": "RTL značka",
}
SPACES = {" ": "nezlomitelná mezera", " ": "úzká nezlomitelná mezera",
          " ": "úzká mezera", " ": "číslicová mezera", " ": "en mezera",
          " ": "em mezera"}

WORD_RE = re.compile(r"[0-9A-Za-zÀ-ž]+(?:[-'][0-9A-Za-zÀ-ž]+)*")
SENT_RE = re.compile(r"[^.!?\n]+[.!?]*")
CONCRETE_RE = re.compile(
    r"\d|\b(?:kW|MW|kWh|MWh|Pa|m³|m3|m²|m2|°C|Kč|EUR|%|dB|ppm|l/s)\b|[°%€]", re.I)
UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZÁČĎÉĚÍŇÓŘŠŤÚŮÝŽ"


def load_lexicon():
    with open(os.path.join(HERE, "fraze.json"), encoding="utf-8") as f:
        data = json.load(f)
    phrases = sorted(data["phrases"].items(), key=lambda kv: -len(kv[0]))
    structures = [(re.compile(p), msg) for p, msg in data["structures"]]
    return phrases, structures


def phrase_re(p):
    return re.compile(r"(?<![0-9A-Za-zÀ-ž])" + re.escape(p) + r"(?![0-9A-Za-zÀ-ž])", re.I)


def match_case(src, repl):
    if not repl:
        return repl
    if src[:1].isupper():
        return repl[:1].upper() + repl[1:]
    return repl


# ---------------------------------------------------------------- cleaning

def clean(text, phrases):
    changes = []
    out = text

    # 1. invisible characters (plus any other Unicode format char, category Cf)
    found = {}
    buf = []
    for ch in out:
        if ch in INVISIBLE or (unicodedata.category(ch) == "Cf" and ch not in "\n\t"):
            found[INVISIBLE.get(ch, f"U+{ord(ch):04X}")] = found.get(
                INVISIBLE.get(ch, f"U+{ord(ch):04X}"), 0) + 1
            continue
        if ch in SPACES:
            found[SPACES[ch]] = found.get(SPACES[ch], 0) + 1
            buf.append(" ")
            continue
        buf.append(ch)
    out = "".join(buf)
    for k, v in found.items():
        changes.append(f"odstraněno: {k} ×{v}")

    # 2. Czech typography
    n = out.count("—")
    if n:
        out = re.sub(r"\s*—\s*", " – ", out)
        changes.append(f"anglická pomlčka — → česká – ×{n}")
    n = len(re.findall(r"(?<=\w)-(?=\s)|(?<=\s)-(?=\s)", out))
    if n:
        out = re.sub(r"(?<=\s)-(?=\s)", "–", out)
        changes.append(f"spojovník mezi mezerami → pomlčka ×{n}")
    q = len(re.findall(r"[\"”]", out))
    if q:
        out = re.sub(r"(?<!„)[“\"](?=\S)([^\"“”„\n]*?)[”\"]", r"„\1“", out)
        rest = len(re.findall(r"[\"”]", out))
        changes.append(f"uvozovky → „české“ ×{(q - rest) // 2}")
    n = out.count("…")
    if n:
        out = out.replace("…", "...")
        changes.append(f"… → ... ×{n}")
    out = re.sub(r"[ \t]{2,}", " ", out)
    out = re.sub(r"\s+([,.!?])", r"\1", out)

    # 3. phrases with a replacement
    for p, repl in phrases:
        if repl is None:
            continue
        rx = phrase_re(p)
        hits = rx.findall(out)
        if hits:
            out = rx.sub(lambda m: match_case(m.group(0), repl), out)
            changes.append(f"„{p}“ → „{repl}“" if repl else f"smazáno „{p}“")
    # tidy after deletions
    out = re.sub(r"[ \t]{2,}", " ", out)
    out = re.sub(r" +([,.!?])", r"\1", out)
    out = re.sub(r",\s*,", ",", out)
    out = re.sub(r"(^|[.!?]\s+|\n)([a-záčďéěíňóřšťúůýž])",
                 lambda m: m.group(1) + m.group(2).upper(), out)
    out = re.sub(r"^[ ,]+", "", out, flags=re.M)
    return out, changes


# ---------------------------------------------------------------- scoring

def clamp(x):
    return max(0.0, min(100.0, x))


def score(text, phrases, structures):
    words = WORD_RE.findall(text)
    nw = max(len(words), 1)
    sents = [s for s in (x.strip() for x in SENT_RE.findall(text)) if len(WORD_RE.findall(s)) >= 2]
    lens = [len(WORD_RE.findall(s)) for s in sents]

    # VARIABILITA - coefficient of variation of sentence length
    if len(lens) >= 3:
        cv = statistics.pstdev(lens) / max(statistics.mean(lens), 1)
        burst = clamp(cv * 160)
        burst_d = f"{len(lens)} vět, délky {min(lens)}–{max(lens)} slov, CV {cv:.2f}"
    else:
        burst, burst_d = 75.0, "příliš málo vět na měření"

    # KONKRÉTNOST - numbers, units, proper nouns per 100 words
    conc = len(CONCRETE_RE.findall(text))
    propers = 0
    for s in sents:
        ws = WORD_RE.findall(s)
        propers += sum(1 for w in ws[1:] if w[0] in UPPER and not w.isupper())
    per100 = (conc + propers) * 100 / nw
    spec = clamp(30 + per100 * 12)
    spec_d = f"{per100:.1f} konkrétních údajů na 100 slov"

    # FRÁZE
    hits, spans = [], []
    for p, repl in phrases:          # longest first, overlapping shorter ones are skipped
        k = 0
        for m in phrase_re(p).finditer(text):
            if any(m.start() < b and a < m.end() for a, b in spans):
                continue
            spans.append((m.start(), m.end()))
            k += 1
        if k:
            hits.append((p, k, repl))
    nh = sum(k for _, k, _ in hits)
    slop = clamp(100 - nh * 100 / nw * 12)
    slop_d = f"{nh} fráze ({nh * 100 / nw:.1f} na 100 slov)"

    # OTISK
    inv = sum(1 for ch in text if ch in INVISIBLE or ch in SPACES or
              (unicodedata.category(ch) == "Cf" and ch not in "\n\t"))
    em = text.count("—")
    curly = len(re.findall(r"[”\"]", text))  # „české“ končí na “, to je správně
    per1k = (inv * 3 + em * 2 + curly * 0.5) * 1000 / max(len(text), 1)
    fp = clamp(100 - per1k * 8)
    fp_d = f"{inv} neviditelných znaků, {em}× —, {curly} anglických uvozovek"

    flags = []
    for rx, msg in structures:
        for m in rx.finditer(text):
            snippet = m.group(0).strip().replace("\n", " ")[:60]
            flags.append(f"{msg}: „{snippet}“")
    for p, _, repl in hits:
        if repl is None:
            flags.append(f"fráze bez náhrady, přepiš: „{p}“")

    checks = {"VARIABILITA": (burst, burst_d), "KONKRÉTNOST": (spec, spec_d),
              "FRÁZE": (slop, slop_d), "OTISK": (fp, fp_d)}
    vals = [v for v, _ in checks.values()]
    overall = clamp(statistics.mean(vals) * 0.6 + min(vals) * 0.4 - min(len(flags), 6) * 3)
    verdict = "OK" if overall >= 70 and min(vals) >= 55 else (
        "PŘEPSAT" if overall >= 50 else "STROJOVÉ")
    return {"checks": {k: {"score": round(v, 1), "detail": d} for k, (v, d) in checks.items()},
            "overall": round(overall, 1), "verdict": verdict, "flags": flags,
            "phrase_hits": [[p, k] for p, k, _ in hits], "words": len(words)}


def bar(x, w=24):
    f = int(round(x / 100 * w))
    return "#" * f + "." * (w - f)


def render(r, title, out=sys.stdout):
    print(f"\n{title}  ·  {r['words']} slov", file=out)
    print("=" * 62, file=out)
    for k, v in r["checks"].items():
        print(f"  {k:<12} {bar(v['score'])} {v['score']:5.1f}   {v['detail']}", file=out)
    print("-" * 62, file=out)
    print(f"  {'CELKEM':<12} {bar(r['overall'])} {r['overall']:5.1f}   {r['verdict']}", file=out)
    if r["flags"]:
        print("\n  K RUČNÍMU PŘEPSÁNÍ:", file=out)
        for f in r["flags"]:
            print(f"   - {f}", file=out)
    print("", file=out)


def main():
    ap = argparse.ArgumentParser(description="Humanizace českého textu pro Instagram.")
    ap.add_argument("input", nargs="?", default="-")
    ap.add_argument("--fix", action="store_true", help="vyčistit, co jde automaticky")
    ap.add_argument("-o", "--out", help="kam uložit vyčištěný text (jinak stdout)")
    ap.add_argument("--json", action="store_true")
    a = ap.parse_args()

    raw = sys.stdin.read() if a.input == "-" else open(a.input, encoding="utf-8").read()
    phrases, structures = load_lexicon()
    before = score(raw, phrases, structures)
    result = {"before": before}
    if a.fix:
        cleaned, changes = clean(raw, phrases)
        after = score(cleaned, phrases, structures)
        result.update({"after": after, "changes": changes, "text": cleaned})
        if a.out:
            with open(a.out, "w", encoding="utf-8") as f:
                f.write(cleaned)
    if a.json:
        print(json.dumps(result, ensure_ascii=False, indent=2))
        return
    render(before, "PŘED" if a.fix else "HODNOCENÍ")
    if a.fix:
        print("ZMĚNY AUTOMATICKY:")
        for c in result["changes"] or ["žádné"]:
            print(f"  - {c}")
        render(result["after"], "PO")
        d = result["after"]["overall"] - before["overall"]
        print(f"  rozdíl: {d:+.1f}")
        if not a.out:
            print("\n--- VYČIŠTĚNÝ TEXT ---\n" + result["text"])


if __name__ == "__main__":
    main()
