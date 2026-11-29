# Režim: Popisek

## Nejdřív rozhodni, jakou úlohu popisek má
**Úloha A – video už háček má.** Reel má háček v prvních 2 s. Popisek není druhý háček; jeho práce je výzva k akci, kontext k ní a slova, podle kterých lidi hledají.

**Úloha B – popisek je obsah.** Fotka ze stavby, carousel. Tady je 1. řádek háček a funguje jako u reelu: konkrétní, krátký, utnutý na napětí, ne uprostřed vedlejší věty.

Řekni, kterou úlohu píšeš.

## Tvar
```
1. řádek   ~125 znaků viditelných ve feedu. A: výzva, jasně. B: háček.
           Nikdy pozdrav, hashtag ani emoji jako první znak.
Tělo       2–6 krátkých odstavců s prázdným řádkem. Tady žijí hledané fráze.
Výzva      jedna. Klíčové slovo do komentářů, ulož si, nebo DM.
Hashtagy   max. 5, na vlastním řádku dole (nebo žádné).
```
Limit je 2 200 znaků, většinou stačí 400–900.

## Hledané fráze > hashtagy
Instagram vyhledávání čte text popisku. Fráze, pod kterou chce INNTEO být k nalezení („regulace vzduchotechniky“, „servis VZT Praha“, „měření a regulace budov“), patří do normální věty v textu. Zeptej se na 2–3 takové fráze, nebo je navrhni podle tématu.

## Pravidla
- **Žádný odkaz v textu** – není klikací. Bio, stories nebo DM.
- **Jedna výzva.** Dvě výzvy = žádná.
- **Klíčové slovo** musí jít napsat: jedno slovo, bez mezer a diakritiky, např. `Napiš CHECKLIST`. Řekni ho i ve videu.
- **Emoji jako interpunkce**, ne dekorace.
- **Alt text** u fotek a carouselů napiš vždy (20 sekund práce, čte ho čtečka i Instagram).
- U B2B je dobrá výzva i: „Pošli to projektantovi / správci, kterému to ušetří čas“ – sdílení je nejsilnější signál.

## Postup
1. Rozhodni A/B a řekni proč.
2. Napiš návrh, u úlohy B dej 2 varianty 1. řádku.
3. `scripts/human.py` – u krátkých textů je fráze vidět nejvíc.
4. `scripts/popisek.py popisek.txt --keywords "fráze1,fráze2"`. Oprav každé CHYBA, o každém VAROVÁNÍ rozhodni nahlas.
5. Vypiš blok ke zkopírování a pak souhrn:

```
POPISEK HOTOV
úloha:      A – háček nese reel
viditelné:  118 / 125 znaků před střihem
výzva:      jedna, napiš CHECKLIST
hashtagy:   4
hledané:    „regulace VZT“ v 3. řádku
kontrola:   OK
alt text:   …
```
Nic se nepublikuje. Lukáš to vloží sám.
