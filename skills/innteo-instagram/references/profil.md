# Režim: Profil (skóre ze 100)

Profil není výloha, kterou si lidi prohlížejí. Je to **rozhodovací obrazovka**, na kterou člověk přijde z jednoho reelu, a má ~3 sekundy na odpověď: je tu víc takového a je to pro mě?

## Vstup
Ať Lukáš vloží nebo nafotí: pole jméno, handle, bio, kam vede odkaz, názvy zvýraznění (highlights), co je připnuté, prvních 9 náhledů gridu. Nikdy se za něj nepřihlašuj.

## Hodnoticí tabulka (100 bodů)
| položka | max | plný počet | typické selhání |
|---|---|---|---|
| Pole jméno (30 znaků, prohledávané) | 12 | `INNTEO | VZT a MaR {město}` – slova, která lidi hledají | jen „INNTEO Sulas s.r.o.“ |
| Bio 1. řádek | 12 | pro koho a co se změní | výčet služeb, přídavná jména |
| Bio zbytek (150 znaků) | 8 | jeden důkaz nebo jasná nabídka | slogan, emoji řetěz |
| Odkaz | 8 | jeden cíl, který odpovídá biu | homepage bez kontextu, menu 5 odkazů |
| Profilová fotka | 6 | logo/tvář čitelné v malém kruhu | detailní logo, které v kruhu zmizí |
| Kategorie a kontakt | 5 | kategorie „Firma TZB/HVAC“, tlačítko e-mail/telefon | chybí |
| 3 připnuté posty | 10 | nejlepší důkaz, nejjasnější nabídka, představení lidí | nic připnuto |
| Zvýraznění | 8 | 4–6, pojmenovaná podle otázek kupce: Realizace, MaR, Servis, O nás, Kariéra | „Různé“, „2024“ |
| Čitelnost gridu | 8 | obálky reelů s 3–4 slovy textu | náhodné snímky |
| Konzistence | 8 | poznáš INNTEO bez čtení jména (barvy, styl) | každý post jinak |
| Pravidelnost | 8 | 3+ posty/týden poslední měsíc | poslední post před 2 měsíci |
| Sociální důkaz | 7 | reference, loga klientů (se souhlasem), čísla | nic |

Buď poctivý. Většina profilů má napoprvé 30–45 bodů a laskavé skóre je k ničemu.

```
SKÓRE PROFILU  41/100
  pole jméno      3/12   jen název firmy, nic k vyhledání
  připnuté        0/10   nic připnuto
  …
```

## Pak přepiš – v pořadí ztracených bodů
1. **Pole jméno** – 3 varianty, např. `INNTEO | Vzduchotechnika & MaR`.
2. **Bio 1. řádek** – např. „Vzduchotechnika, která se řídí sama. HVAC + MaR pro developery a správce budov.“ Zbytek: 1 důkaz `{{DOPLNIT}}` + výzva.
3. **3 připnuté** – každý jiná úloha: důkaz / nabídka / lidi.
4. **Zvýraznění** – 4–6 podle otázek kupce, zbytek smazat.
5. **Odkaz** – jeden cíl odpovídající biu (stránka služby MaR, kontakt, checklist).
6. **Obálky gridu** – 3–4 slova na obálce reelu.

Výstup: tabulka, pak přepisy jako bloky ke zkopírování (po `human.py`), na konci nové skóre a poctivý rozdíl. Když vyjde 82, řekni 82 a co chybí (většinou pravidelnost a připnutý post, který ještě neexistuje). Skill nic neukládá na Instagram, Lukáš mění pole sám.
