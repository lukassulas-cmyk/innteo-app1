"""Čeština pro Sellbirdovo hledání firem a lidí.

Sellbird zná obory na OpenStreetMap jen anglicky a španělsky a v menu webu
hledá stránky o týmu jen anglicky a francouzsky. Tady se k jeho slovníkům
přidají česká slova. Nic se nepřepisuje, jen přidává, a když se Sellbird
v nové verzi změní tak, že to nejde, jen se to zapíše do logu.
"""

from __future__ import annotations

import logging

logger = logging.getLogger("innteo.cz")

# Český výraz v icp.industries -> značky OpenStreetMap. Výrazy jsou kousky
# slov ("škol" najde škola, školy, základní škola), s diakritikou i bez.
OSM_OBORY: dict[str, list[str]] = {
    "vzduchotechn": ["craft=hvac"],
    "klimatiz": ["craft=hvac"],
    "topen": ["craft=hvac", "craft=plumber"],
    "instalat": ["craft=plumber"],
    "elektro": ["craft=electrician"],
    "elektrik": ["craft=electrician"],
    "hotel": ["tourism=hotel"],
    "penzion": ["tourism=guest_house"],
    "škol": ["amenity=school"],
    "skol": ["amenity=school"],
    "mateřsk": ["amenity=kindergarten"],
    "matersk": ["amenity=kindergarten"],
    "nemocnic": ["amenity=hospital"],
    "poliklinik": ["amenity=clinic"],
    "domov pro senior": ["amenity=social_facility"],
    "domov senior": ["amenity=social_facility"],
    "správ": ["office=property_management"],
    "sprav": ["office=property_management"],
    "realit": ["office=estate_agent"],
    "stavebn": ["craft=builder", "office=construction_company"],
    "aquapark": ["leisure=water_park"],
    "koupališt": ["leisure=water_park"],
    "koupalist": ["leisure=water_park"],
    "sportovn": ["leisure=sports_centre"],
    "úřad": ["amenity=townhall"],
    "urad": ["amenity=townhall"],
    "obchodní centr": ["shop=mall"],
    "obchodni centr": ["shop=mall"],
    "supermarket": ["shop=supermarket"],
    "výrob": ["man_made=works"],
    "vyrob": ["man_made=works"],
    "datov": ["telecom=data_center"],
}

# Stránky webu, kde česká firma uvádí lidi. Bez diakritiky: Sellbird ji
# před porovnáním z adres i popisků odstraní.
ODKAZY_LIDE = r"tym|nas[- ]tym|vedeni|management|kdo[- ]jsme|lide|zamestnanci|spolecnici"
ODKAZY_O_FIRME = r"o[- ]nas|o[- ]firme|o[- ]spolecnosti|spolecnost|firma|historie|profil"
ODKAZY_KONTAKT = r"kontakt|kontakty"


def pridej_osm_obory() -> bool:
    try:
        from sellbird.collectors.discover import OpenStreetMap
    except Exception as e:  # jiná verze Sellbirdu
        logger.warning(f"INNTEO: české obory pro OpenStreetMap nejdou přidat ({e}).")
        return False
    puvodni = dict(OpenStreetMap.TAG_MAP)
    # Česká slova jdou první: Sellbird bere první shodu.
    OpenStreetMap.TAG_MAP = {**OSM_OBORY, **{k: v for k, v in puvodni.items() if k not in OSM_OBORY}}
    return True


def pridej_ceske_odkazy() -> bool:
    try:
        from sellbird.collectors import people
        vahy = list(people._LINK_WEIGHTS)
        doplnky = {3: ODKAZY_LIDE, 2: ODKAZY_O_FIRME, 1: ODKAZY_KONTAKT}
        nove = []
        for vaha, vzor in vahy:
            pridat = doplnky.pop(vaha, "")
            if pridat and pridat not in vzor:
                vzor = f"{vzor}|{pridat}"
            nove.append((vaha, vzor))
        people._LINK_WEIGHTS = tuple(nove)
        return True
    except Exception as e:
        logger.warning(f"INNTEO: české odkazy na stránky o týmu nejdou přidat ({e}).")
        return False
