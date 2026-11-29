# Režim: Humanizace

```bash
python3 scripts/human.py draft.txt                    # jen hodnocení a nálezy
python3 scripts/human.py draft.txt --fix -o cisty.txt # vyčistí, co jde automaticky, a ohodnotí výsledek
```
Seznam frází je v `scripts/fraze.json` – je určený k úpravám. Když Lukáš nějaké slovo opravdu používá, vyřaď ho odtud.

## Proč na IG víc než jinde
Popisky jsou krátké a scénáře se říkají nahlas. Jedna strojová věta v 600 znacích je velký podíl textu, a voiceover, který se nedá říct přirozeně, je poznat při prvním záběru. Problém není detektor – problém je člověk, který odscrolluje, protože to zní jako leták.

## Co se opraví automaticky
1. **Neviditelné znaky** – nulové mezery, spojovače, měkké spojovníky, BOM, tagové znaky, nezlomitelné mezery. Klávesnice je nevyrobí, přežijí kopírování.
2. **Typografie (česká!)** – anglická dlouhá pomlčka — → česká pomlčka s mezerami –; "rovné" a “anglické” uvozovky → „české“; … → tři tečky.
3. **Fráze z `fraze.json`** – „v dnešní rychlé době“, „komplexní řešení“, „na míru“, „nedílná součást“, „posunout na další úroveň“, „neváhejte nás kontaktovat“, „pojďme se ponořit“, „zastav scrollování“, „sleduj pro víc“… Nahradí se jednodušším slovem nebo smažou (jen ty, které mají náhradu).

## Co se jen označí (přepiš ručně)
- „Nejde jen o X, jde o Y“ / „nejen X, ale i Y“
- trojice přídavných jmen a výčty po třech
- řečnické otázky na samostatném řádku („Výsledek?“)
- úvod videa („V tomto videu vám ukážu…“)
- seznamy s emoji na začátku každého řádku
- 3+ slova VELKÝMI za sebou
- zeď hashtagů, „sleduj pro víc“, „označ kamaráda“
- fráze bez náhrady (např. „jsme lídrem na trhu“ – přepiš konkrétním důkazem)

To je tvoje práce. Přepiš každou označenou věc se zachováním smyslu, pak spusť znovu.

## 4 kontroly (0–100, víc = lidštější)
| kontrola | měří | strojově vypadá |
|---|---|---|
| VARIABILITA | rozptyl délek vět | všechny věty stejně dlouhé |
| KONKRÉTNOST | čísla, jednotky, jména na 100 slov | abstraktní podstatná jména |
| FRÁZE | nálezy ze seznamu na 100 slov | slovník letáku |
| OTISK | neviditelné znaky, —, “” na 1000 znaků | typograficky „dokonalé“ |

Verdikt: 60 % průměr + 40 % nejslabší kontrola. OK = celkem 70+ a žádná kontrola pod 55.

## Řekni poctivě
Jsou to lokální heuristiky. Nevolají žádný detektor AI a nemůžou slíbit jeho verdikt. Netvrď, že text je „nedetekovatelný“.

## Pořadí
1. `human.py draft.txt --fix -o cisty.txt`
2. Přepiš označená místa.
3. Znovu `human.py cisty.txt`.
4. Není-li OK, oprav nejslabší kontrolu. Dvě kola jsou normální; pět znamená, že je potřeba jiný návrh, ne další kola.
5. Ukaž vyčištěný text i skóre, nikdy jen skóre.
