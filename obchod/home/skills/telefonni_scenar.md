# Telefonní scénář (pro vás, ne pro Sellbird)

Tento soubor Sellbird nenačítá. Je to tahák k seznamu `sellbird innteo-volani`.

## 1. Recepce

"Dobrý den, [jméno] z INNTEO Sulas. Děláme servis vytápění, vzduchotechniky a regulace.
Kdo u vás má na starosti technologie budovy? Případně pan/paní [jméno ze seznamu]?"

## 2. Správný člověk (20 sekund)

1. Kdo jsem: "Jsme firma z oboru vytápění a vzduchotechniky a děláme i měření a regulaci."
2. Proč volám: věta ze sloupce **První věta** v seznamu (vychází z jejich webu).
3. Otázka: "Kdo se vám teď o regulaci stará?" / "Jak jste spokojení?"

## 3. Podle odpovědi

- **Zájem** → domluvit prohlídku (dva konkrétní termíny). Zapsat do kalendáře.
- **"Pošlete to e-mailem"** → zeptat se na adresu, říct "pošlu krátký e-mail s návrhem
  termínu", po hovoru: `sellbird innteo-souhlas adresa@firma.cz --poznamka "telefon, p. Novák"`.
- **Námitka** → viz `objection_handling.md`.
- **Ne** → poděkovat, zapsat. Firmu přidat do `compliance.do_not_contact`.

## 4. Po hovoru

Do CSV vyplnit sloupce **Výsledek hovoru** a **Souhlas s e-mailem**.

## Pravidla

- Volat na firemní čísla z webu, v pracovní době. Ne na soukromé mobily.
- Kdo řekne ne, tomu už nevolat ani nepsat.
- Nic nevymýšlet: úspory, reference, "všiml jsem si", když to není pravda.
