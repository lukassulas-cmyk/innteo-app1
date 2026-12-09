"""ARES: jednatelé z odpovědi obchodního rejstříku. Smyšlená data."""

from innteo_sellbird import ares
from innteo_sellbird.ares import jednatele_z_vr, over_firmu, zakladni_udaje

VR = {
    "icoId": "12345679",
    "zaznamy": [
        {"primarniZaznam": False, "statutarniOrgany": [
            {"nazevOrganu": "Statutární orgán", "clenoveOrganu": [
                {"fyzickaOsoba": {"jmeno": "STARÝ", "prijmeni": "ZÁZNAM"}}]}]},
        {"primarniZaznam": True, "statutarniOrgany": [
            {"nazevOrganu": "Statutární orgán", "clenoveOrganu": [
                {"fyzickaOsoba": {"jmeno": "JANA", "prijmeni": "VZOROVÁ"},
                 "clenstvi": {"funkce": {"nazev": "jednatel"}}},
                {"fyzickaOsoba": {"jmeno": "PETR", "prijmeni": "BÝVALÝ"}, "datumVymazu": "2020-01-01"},
                {"pravnickaOsoba": {"obchodniJmeno": "Holding Vzor a.s."}},
            ]},
            {"nazevOrganu": "Dozorčí rada", "clenoveOrganu": [
                {"fyzickaOsoba": {"jmeno": "Karel", "prijmeni": "Smyšlený"}, "funkce": "člen dozorčí rady"}]},
        ]},
    ],
}


def test_jednatele_jen_aktualni_fyzicke_osoby_z_primarniho_zaznamu():
    lide = jednatele_z_vr(VR)
    assert [c["jmeno"] for c in lide] == ["Jana Vzorová", "Karel Smyšlený"]
    assert lide[0]["funkce"] == "jednatel"
    assert lide[1]["organ"] == "Dozorčí rada"


def test_jednatele_divna_data():
    assert jednatele_z_vr(None) == []
    assert jednatele_z_vr({"zaznamy": []}) == []


def test_zakladni_udaje():
    assert zakladni_udaje({"obchodniJmeno": "Hotel Vzor s.r.o.",
                           "sidlo": {"textovaAdresa": "Vzorová 1, 100 00 Praha"}}) == (
        "Hotel Vzor s.r.o.", "Vzorová 1, 100 00 Praha")
    assert zakladni_udaje("nesmysl") == ("", "")


async def test_over_firmu(monkeypatch):
    monkeypatch.setattr(ares, "PAUZA", 0)
    dotazy = []

    async def get_json(url):
        dotazy.append(url)
        if url.endswith("/ekonomicke-subjekty/12345679"):
            return 200, {"obchodniJmeno": "Hotel Vzor s.r.o.", "sidlo": {"textovaAdresa": "Praha"}}
        if url.endswith("/ekonomicke-subjekty-vr/12345679"):
            return 200, VR
        return 404, None

    v = await over_firmu("12345679", get_json)
    assert v["ok"] and v["nazev"] == "Hotel Vzor s.r.o." and len(v["jednatele"]) == 2
    assert (await over_firmu("00000019", get_json)) == {"ok": False, "chyba": "IČO v ARES neexistuje"}
