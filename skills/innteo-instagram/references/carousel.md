# Režim: Carousel

Carousel = nejdelší čas strávený na postu (swipe je interakce). Instagram ho navíc může ukázat znovu od pozdějšího slidu, takže i slide 2 musí obstát sám.

## Carousel, nebo reel?
- **Carousel:** nápad má posloupnost a chce se číst znovu – kroky, checklist, srovnání, před/po, seznam ke screenshotu („5 chyb u uvádění VZT do provozu“, „Co musí umět dispečink“).
- **Reel:** nápad má pohyb, tvář nebo výsledek, který je třeba vidět.
- Jedno tvrzení není ani jedno – je to reel. Řekni to.

## Struktura (6–10 slidů)
```
1        TITULKA   háček, max 6 slov, čitelné i jako miniatura. Pod ním 1 řádek slibu.
2        SÁZKA     proč na tom záleží, 1 věta. Funguje jako druhá titulka, ne úvod.
3 až N   JEDNA MYŠLENKA NA SLIDE: nadpis 3–7 slov, max 25 slov textu.
N+1      SHRNUTÍ   celé jako seznam. Tenhle slide si lidi fotí a posílají kolegům.
POSLEDNÍ VÝZVA     jedna: ulož si, napiš KLÍČOVÉ SLOVO, nebo pošli kolegovi.
```

## Pravidla
- **Titulka je 80 % výsledku.**
- Text drž uvnitř, 120 px od každého okraje (ořez náhledu se mění).
- **Čísluj slidy** (3/8).
- Žádný slide není odstavec. Nad 25 slov = dva slidy.
- **@handle na každém slidu** malým písmem dole – screenshoty kolují bez tebe.
- U technických témat: schéma nebo fotka ze skutečné stavby > stocková fotka.
- Alt text aspoň k titulce.

## Výroba souborů (po schválení textu)
1080×1350 px (4:5), PNG/JPG. Lze vyrobit jako HTML (jeden `<section>` 1080×1350 na slide) a vyfotit headless prohlížečem. Písmo min. 32 px, jedna akcentní barva, brand INNTEO (pokud existuje brand manuál, použij ho, nevymýšlej paletu). Nebo připrav podklady pro Canvu.

## Výstup
```
🖼️ CAROUSEL · 8 slidů · cílovka: správci budov
1  TITULKA  5 VĚCÍ, KTERÉ MUSÍ UMĚT DISPEČINK
            Čtvrtou nemá skoro nikdo.        [vizuál: screenshot dispečinku]
2  SÁZKA    Dispečink, který jen svítí zeleně, ti neušetří ani korunu.
3  …
7  SHRNUTÍ  všech 5 bodů v seznamu
8  VÝZVA    Ulož si to na příští poptávku. / Pošli správci, který…
Popisek: úloha B → režim Popisek
```
Text i popisek proženeš `human.py`. Soubory vyráběj až po schválení textu.
