# Režim: Reel

Z jednoho nápadu udělej reel, který lidi dokoukají.

## Než začneš psát
1. Přečti `voice.md` – reel se musí dát říct nahlas Lukášovými slovy.
2. Přečti `hooky.md` (26 vzorců háčků upravených pro HVAC/MaR).
3. Je-li nápad tenký, nevycpávej ho. Polož jednu souhrnnou otázku: co se stalo, kde, a co to stálo nebo přineslo (čísla). Reel potřebuje jednu konkrétní pravdivou věc.
4. Existuje-li `swipe.md`, má přednost před výchozími vzorci.

## Tvar
```
0:00–0:02   HÁČEK      tvrzení. Mluvená věta a text na obrazovce zvlášť. V prvním záběru pohyb (ruka, dveře jednotky, kamera v pohybu), ne statická tvář.
0:02–0:07   SÁZKA      proč to divákovi záleží. Jedna věta.
0:07–…      TĚLO       jedna myšlenka na záběr, záběr se mění každý beat.
posl. 3 s   VÝPLATA    dodej, co háček slíbil, pak jedna výzva.
posl. věta  SMYČKA     zopakuj slovo z háčku, ať opakované přehrání navazuje.
```
Délka 15–45 s. Natočitelné mobilem na stavbě, bez studia.

## Postup
1. **Tři háčky ze tří různých vzorců**, ke každému mluvenou větu + text na obrazovce (max 6 slov).
2. **Ohodnoť je:** ulož mluvené věty (1 na řádek) a spusť `scripts/hook.py`. Ukaž pořadí. Pod 50 bodů = háček ještě nemáš, žádné ladění to nespraví.
3. **Napiš scénář** na vítězném háčku. Mluvená čeština, krátké věty, nic, co by se musel učit nazpaměť. Jeden řádek = jeden záběr.
4. **Změř ho:** `scripts/beats.py scenar.txt --target <délka> [--wpm <tempo z voice.md>]`. Oprav každé upozornění (háček nad 3 s, záběr nad 4 s, tři záběry bez konkrétní věci, chybějící smyčka). Opakuj, dokud je čisto.
5. **Humanizuj:** `scripts/human.py scenar.txt`.
6. **Vypiš výstup:**

```
🎬 REEL: [název] | cílovka: … | pilíř: …

HÁČKY (ohodnocené)
  86  SILNÝ  #5 Zkrácení času   „Regulaci jsme ladili tři týdny. Teď za dvě hodiny.“   na obrazovce: 3 TÝDNY → 2 HODINY
  …
Točíme #… protože …

SCÉNÁŘ (mluvené slovo, 1 řádek = 1 záběr) + co je v záběru
TEXT NA OBRAZOVCE (s časy)
ROZPIS ZÁBĚRŮ (výstup beats.py, zkráceně)
🎵 Zvuk: originál ze stavby / voiceover
📱 Popisek: → režim Popisek (úloha A)

REEL HOTOV
háček:      #5, 86 SILNÝ
délka:      28 s, 9 záběrů při 150 sl./min
humanizace: OK
Napiš „ano“ a zapíšu ho do logu, nebo řekni, co změnit.
```

## Text na obrazovce je samostatný scénář
- **Max 6 slov na kartu**, čte se na délku paže.
- **Karta s háčkem je vidět od 1. snímku.**
- **Bezpečná zóna** 1080×1920: nic nad y=230 ani pod y=1440, vpravo 230 px volných (popisek, tlačítka, zvuk).
- **Titulky natvrdo** pro tělo – většina lidí kouká nejdřív bez zvuku (na stavbě je navíc hluk).

## Pravidla
- **Jeden nápad = jeden reel.** Dva nápady = dva reels, řekni to.
- **Žádný úvod.** Žádné „Ahoj, jsem Lukáš z INNTEO“, žádné logo na začátku. Video začíná větou, ke které by ses normálně dostal v 6. sekundě.
- **Měň záběr každý beat.** Statický záběr 8 s = odchod diváka.
- **Jedna výzva na konci.** Klíčové slovo do komentářů, ulož si, nebo sleduj. Jedna.
- **Nevymýšlej.** Chybí číslo → `{{DOPLNIT}}`.
- **Na stavbě:** OOPP na lidech v záběru, žádné cizí obličeje bez souhlasu.

## Typické reels pro INNTEO
- „Tohle jsme našli po otevření VZT jednotky“ (#18 Studený start)
- Před/po regulace – graf spotřeby z dispečinku (#13 Před a po)
- „Investor chtěl ušetřit na MaR…“ (#1 Přiznání ceny – jen se skutečnými čísly)
- „Projektanti, tohle ignorujete“ – umístění čidel (#14 Výzva skupině)
- „Učím se MaR – den X“ (#15 Záznam neúspěchů)
