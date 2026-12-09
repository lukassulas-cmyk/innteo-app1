"""Pravidla pro odeslání e-mailu: česká legislativa a český styl.

1. ``innteo.souhlas``: studený e-mail (první e-mail a navazující z kampaně)
   odejde jen na adresu nebo doménu, která je v ``souhlasy.txt``.
   Zákon č. 480/2004 Sb. (§ 7) dovoluje obchodní sdělení e-mailem jen se
   souhlasem adresáta, a to i u firem. Výjimkou jsou vlastní zákazníci
   (stejné nebo podobné služby). Postup: zavolat, domluvit se, že pošlete
   podklady, přidat adresu do souhlasy.txt. E-mail, který Sellbird mezitím
   připravil a vy ho schválili, pak odejde v dalším cyklu sám.
   Odpovědi na e-maily, které vám někdo poslal, se nezdržují.

2. ``innteo.styl``: podrží e-mail s frázemi, podle kterých je v češtině
   poznat robot nebo leták. Sellbird sám hlídá jen anglické fráze.

Pravidlo umí e-mail jen podržet, nikdy ho pustit přes Sellbirdovy kontroly.
"""

from __future__ import annotations

import re
from pathlib import Path

from sellbird.send_hooks import Hold

from innteo_sellbird.sken import bez_diakritiky

SOUBOR_SOUHLASU = "souhlasy.txt"


def soubor_souhlasu() -> Path:
    from sellbird.workspace_home import current_home
    return Path(current_home().root) / SOUBOR_SOUHLASU


def nacti_souhlasy(cesta: Path | None = None) -> set[str]:
    """Adresy a domény se souhlasem, malými písmeny. Chybějící soubor = nikdo."""
    cesta = cesta or soubor_souhlasu()
    try:
        radky = cesta.read_text(encoding="utf-8-sig").splitlines()
    except (FileNotFoundError, OSError):
        return set()
    out = set()
    for radek in radky:
        hodnota = radek.split("#", 1)[0].strip().lower().removeprefix("@")
        if hodnota:
            out.add(hodnota)
    return out


def ma_souhlas(adresa: str, souhlasy: set[str]) -> bool:
    """Adresa nebo její doména (i nadřazená: firma.cz kryje mail.firma.cz)."""
    adresa = (adresa or "").strip().lower()
    if not adresa or "@" not in adresa:
        return False
    if adresa in souhlasy:
        return True
    domena = adresa.rsplit("@", 1)[1]
    casti = domena.split(".")
    return any(".".join(casti[i:]) in souhlasy for i in range(len(casti) - 1))


DUVOD_SOUHLAS = ("čeká na souhlas: studený e-mail jen se souhlasem (zákon 480/2004 Sb.). "
                 "Po domluvě přidejte adresu nebo doménu do souhlasy.txt, odejde sám")


async def pravidlo_souhlas(check):
    if not check.cold:
        return None
    if ma_souhlas(check.item.get("to_email", ""), nacti_souhlasy()):
        return None
    return Hold(DUVOD_SOUHLAS)


# Fráze bez diakritiky, malými písmeny. Celá slova, ne kousky jiných slov.
ROBOTI_FRAZE = (
    "doufam, ze se mate dobre", "doufam, ze se mate", "doufam, ze vas tento e-mail",
    "doufam, ze vas tento email", "nevahejte nas kontaktovat", "nevahejte se ozvat", "nevahejte",
    "dovoluji si vas oslovit", "dovolte mi, abych", "dovolte mi predstavit", "rad bych vas oslovil",
    "obracim se na vas", "jen jsem se chtel", "jen bych se chtel pripomenout",
    "komplexni reseni", "reseni na miru", "revolucni", "inovativni reseni", "jedinecna prilezitost",
    "na dalsi uroven", "v dnesni dobe", "v dnesni rychle", "v dnesnim svete", "zcela zdarma",
    "exkluzivni nabidka", "garantujeme", "synergie", "klicovy partner", "nejlepsi na trhu",
    "za skvele ceny", "spickov", "profesionalni pristup", "spokojenost zakazniku je",
    "neopakovateln", "limitovana nabidka", "neodolateln",
)
_FRAZE_RE = tuple((f, re.compile(r"(?<![a-z])" + re.escape(f).replace(r"\ ", r"\s+")))
                  for f in ROBOTI_FRAZE)


def roboticke_fraze(text: str) -> list[str]:
    nizke = bez_diakritiky(text or "").lower()
    nalez = [f for f, rx in _FRAZE_RE if rx.search(nizke)]
    # "nevahejte" je obsaženo v delších frázích, nehlásit dvakrát
    if len(nalez) > 1 and "nevahejte" in nalez:
        nalez.remove("nevahejte")
    return nalez


async def pravidlo_styl(check):
    fraze = roboticke_fraze(f"{check.item.get('subject', '')}\n{check.item.get('body', '')}")
    if not fraze:
        return None
    ukazka = ", ".join(f'"{f}"' for f in fraze[:3])
    return Hold(f"zní jako robot nebo leták: {ukazka}. Upravte text a schvalte znovu")
