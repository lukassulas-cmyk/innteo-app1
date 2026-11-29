# Režim: Průzkum (co funguje v oboru)

Výzkum. Ostatní režimy píšou, tenhle se dívá. Stačí 1× měsíčně – vzorce vydrží sezónu.

## Hlavní myšlenka
**Zhlédnutí nejsou důkaz.** Účet s 200 000 sledujícími a reelem na 40 000 měl slabý den. Účet s 3 000 sledujícími a reelem na 40 000 něco našel – a to se dá převzít. Řaď podle **násobku mediánu**: zhlédnutí / medián posledních ~12 reelů daného účtu. Nad 3× = signál, pod 1,5× = běžný den.

Sbírej účty do ~10× velikosti INNTEO.

## Krok 1: účty (6–12)
- **4 přímé** – HVAC/MaR firmy v ČR/SK, o kousek napřed.
- **4 příbuzné** – jiný obor, stejné publikum (developeři, facility, stavební firmy, projektanti, výrobci jako Daikin, Siemens, Schneider, Belimo…). Odtud se berou formáty dřív, než je má obor.
- **2–4 velké zahraniční HVAC tvůrci** – jen kvůli formátu, ne tónu.
Plus: ať Lukáš otevře svou sbírku Uložené – nejrelevantnější korpus, už vyfiltrovaný jeho vkusem.

## Krok 2: dívej se – čti, nescrapuj
- Jen nástrojem, který session reálně má (prohlížeč s Lukášem u počítače), nebo ať Lukáš vloží data.
- **Nikdy se nepřihlašuj za Lukáše a nechtěj heslo.**
- Ručně, lidskou rychlostí: ~10 účtů × tucet reelů. Žádný crawler, žádná scrapovací služba (porušení podmínek).
- **Kopíruj vzorec, nikdy video.** Tvar háčku, strukturu, délku, střih. Ne jejich scénář. U každého řádku uveď zdroj.
- Alternativa: YouTube Shorts mají veřejná zhlédnutí i titulky.

Za každý reel zapiš: účet | sledující | medián | zhlédnutí | háček doslovně | text na obrazovce | délka | výzva.

## Krok 3: vyhodnoť
Spočítej násobky, ke každému háčku přiřaď vzorec z `hooky.md` a ohodnoť ho `scripts/hook.py`. Řekni jen 3 věci:
1. **Které vzorce jsou v horní třetině nadreprezentované** (s počty). 2 vzorce 4× napříč 6 účty = zjištění. 1 vzorec 2× = ne.
2. **Co mají horní reely strukturálně společného** (délka háčku, vizuální výplata, pohyb v 1. snímku, kde je výzva).
3. **Nezařazené háčky** – buď šum, nebo vzorec, který v `hooky.md` chybí. Nejcennější sloupec.
Uveď velikost vzorku a jistotu. 40 reelů ze 6 účtů něco podpoří, 12 ne.

## Krok 4: přetav na INNTEO
Pro 3 nejlepší vzorce napiš **verzi INNTEO** – vlastní příběh, vlastní číslo (nebo `{{DOPLNIT}}`), v tvaru, který funguje. Nikdy „udělej reel jako tenhle“ – vždy větu, kterou může Lukáš říct zítra.

Ulož do `~/.claude/innteo-instagram/swipe.md`. Režimy Reel a Plán ho čtou. Skill nic nepostuje, nesleduje, nelajkuje ani nepíše.
