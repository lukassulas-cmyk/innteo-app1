# TČ Kompas – kalkulačka tepelného čerpadla: návod k provozu a prodeji

> **Všechna nastavení firmy jsou v jednom souboru `tc/config.js`:** IČO, sídlo, telefon, e-mail,
> odkazy na platební bránu, ceny. Doplňte hlavně **IČO a sídlo** – zobrazí se v patičce
> a v obchodních podmínkách (`tc/podminky.html`), bez nich by prodej licencí nebyl v pořádku.

**Co to je:** webová aplikace pro domácnosti „Vyplatí se mi tepelné čerpadlo?“. Člověk zadá dům a současné topení
a hned vidí potřebný výkon, roční úsporu, návratnost a splátku bezúročného úvěru NZÚ 2026. Každý výpočet končí
poptávkou pro INNTEO. Placená verze PRO odemyká nástroje pro náročné majitele domů a pro montážní firmy.

**Adresa (po sloučení do `main`):** https://lukassulas-cmyk.github.io/innteo-app1/tc/

## Jak aplikace vydělává

| Zdroj | Cena | Pro koho |
|---|---|---|
| Poptávky na instalaci TČ | zakázka 250–450 tis. Kč | domácnosti → INNTEO (hlavní příjem) |
| PRO Domácnost | 199 Kč jednorázově | majitelé domů, kteří chtějí detail a report |
| PRO Firma | 490 Kč/měsíc nebo 4 900 Kč/rok | montážníci, projektanti, prodejci TČ |
| Prodej poptávek z regionů, kam nejezdíte | 300–800 Kč za poptávku | jiné montážní firmy (později) |

Orientačně: 1 500 návštěv měsíčně → ~2 % poptávek = 30 poptávek → 2–3 zakázky. Jedna zakázka vydělá víc než stovky PRO licencí.

## Co je zdarma a co v PRO

- **Zdarma:** tepelná ztráta, výkon TČ, úspora, návratnost, úvěr/dotace NZÚ, graf na 20 let, emise CO₂, poptávka.
- **PRO Domácnost:** ztráty po místnostech, citlivost na ceny energií, srovnání 9 zdrojů tepla, report k tisku/PDF, 3 projekty.
- **PRO Firma:** navíc vlastní firma a cenová nabídka na reportu, neomezeně projektů, záloha projektů.

## Jak prodat licenci (dnes, bez platební brány)

1. Zákazník klikne v Ceníku na „Koupit“ → pošle objednávku e-mailem na info@innteo.net.
2. Vystavíte fakturu. Po zaplacení otevřete `…/tc/licence.html`.
3. Při prvním použití vložte **soukromý klíč** ze souboru `TAJNE-licencni-klic.txt` (prohlížeč si ho zapamatuje).
4. Vyplňte jméno/e-mail zákazníka, plán a platnost → **Vydat klíč** → zkopírujte připravený text do e-mailu.
5. Zákazník klíč vloží přes „Mám licenční klíč“. Klíč je digitálně podepsaný, nejde ho padělat.

> Soukromý klíč si uložte do správce hesel. Bez něj nevydáte další licence. Do gitu se nedostane (je v `.gitignore`).

## Platba kartou (doporučený další krok, ~20 minut)

1. Založte účet na stripe.com (nebo Comgate / GoPay pro české platby a QR).
2. Vytvořte 3 *Payment Links*: 199 Kč jednorázově, 490 Kč měsíčně, 4 900 Kč ročně.
3. U každého nastavte po zaplacení přesměrování na `https://lukassulas-cmyk.github.io/innteo-app1/tc/#zaplaceno`.
4. Odkazy vložte do `tc/config.js` → `payLinks` (`home`, `firmM`, `firmY`).
5. Stripe vám pošle e-mail o platbě → vydáte klíč postupem výše.

## Poptávky chodí na e-mail – jednorázová aktivace

Poptávky z formuláře odesílá služba FormSubmit přímo na **info@innteo.net** (i s celým výpočtem).
**Po první poptávce přijde na info@innteo.net e-mail „Action Required: Activate FormSubmit“ – klikněte na Activate.**
Teprve pak chodí poptávky automaticky. Doporučuji si hned poslat zkušební poptávku sami.
Kdyby služba nefungovala, formulář zákazníkovi nabídne odeslání přes jeho e-mail, žádná poptávka se neztratí.

## Jak dostat lidi na web

- **Google Search Console** (zdarma, 10 minut): search.google.com/search-console → přidat web
  `https://lukassulas-cmyk.github.io/innteo-app1/tc/` → ověřit → odeslat sitemapu `tc/sitemap.xml`.
  Google pak stránku rychleji najde a uvidíte, na co ji lidé hledají.
- **Sdílení:** tlačítko „Sdílet výsledek odkazem“ vytvoří odkaz s výpočtem; ve Facebooku a WhatsAppu se zobrazí náhledový obrázek.

- **Google (SEO):** stránka cílí na „kalkulačka tepelného čerpadla“, „vyplatí se tepelné čerpadlo“, „návratnost tepelného čerpadla“,
  „dotace tepelné čerpadlo 2026“. Pomůže vlastní doména (např. `kalkulackatc.cz`) a odkazy z webu innteo.cz.
- **Google Ads:** 3–5 tis. Kč/měsíc na výše uvedená slova v okruhu, kde montujete.
- **Facebook skupiny** o tepelných čerpadlech, rekonstrukcích a NZÚ – kalkulačka je užitečná, lidé ji rádi sdílejí.
- **Instagram INNTEO:** reels „Kolik ušetří TČ v domě 140 m²?“ s odkazem na kalkulačku.
- **PRO Firma:** oslovte montážníky a prodejce TČ (report s jejich logem šetří čas u každé nabídky).

## Úprava čísel

Ceny licencí jsou v `tc/config.js` (`prices`). Výchozí ceny energií, investic a dotací jsou v `tc/index.html` v objektech `FUEL`, `DEF` a `SRC`.
Podmínky NZÚ ověřujte na novazelenausporam.cz a čísla upravte, když se změní.
