"""Sken webu: signály, IČO, telefony, e-maily. Jen smyšlená data."""

from innteo_sellbird.sken import (
    ico_je_platne, najdi_ico, najdi_obecne_emaily, najdi_telefony, skenuj_firmu, text_stranky,
    vyhodnot,
)

HOMEPAGE = """<html><head><style>.x{}</style><script>var a=1;</script></head><body>
<nav><a href="/kariera">Kariéra</a> <a href="/o-nas">O nás</a> <a href="https://jinde.example.org/">Partner</a>
<a href="mailto:info@hotel-vzor.example.com">napište</a></nav>
<h1>Hotel Vzor</h1>
<p>V roce 2027 nás čeká rekonstrukce wellness a nová vzduchotechnika.</p>
<p>Budovu řídí systém Siemens Desigo.</p>
<footer>Hotel Vzor s.r.o., IČO: 12345679, tel. +420 555 123 456, info@hotel-vzor.example.com,
jan.novak@hotel-vzor.example.com, info@cizi.example.net</footer>
</body></html>"""

KARIERA = """<html><body><h2>Volná místa</h2>
<p>Hledáme technika údržby budov na plný úvazek, nástup ihned.</p></body></html>"""


def test_ico_kontrolni_soucet():
    assert ico_je_platne("12345679")
    assert ico_je_platne("00000019")
    assert not ico_je_platne("12345678")
    assert not ico_je_platne("1234567")
    assert not ico_je_platne("abcdefgh")


def test_najdi_ico_bere_jen_platne():
    assert najdi_ico("IČ: 12345678, IČO: 1234 5679") == "12345679"
    assert najdi_ico("bez čísla") == ""


def test_telefony_normalizace_a_limit():
    text = "tel 555 123 456, +420 555 123 456, 777123456, 601 111 222, 602 333 444"
    t = najdi_telefony(text)
    assert t[0] == "+420 555 123 456"
    assert "+420 777 123 456" in t
    assert len(t) == 3


def test_emaily_jen_obecne_na_domene_firmy():
    text = "info@firma.example.com jan.novak@firma.example.com servis@mail.firma.example.com info@jina.example.com"
    assert najdi_obecne_emaily(text, "www.firma.example.com") == [
        "info@firma.example.com", "servis@mail.firma.example.com"]


def test_text_stranky_bez_skriptu():
    t = text_stranky(HOMEPAGE)
    assert "var a" not in t and ".x{}" not in t
    assert "rekonstrukce wellness" in t


def test_vyhodnot_signaly_a_skore():
    v = vyhodnot([("https://hotel-vzor.example.com/", text_stranky(HOMEPAGE))], "hotel-vzor.example.com")
    kody = {s["kod"] for s in v["signaly"]}
    assert {"REKONSTRUKCE", "MAR_SYSTEM", "TECHNOLOGIE_BUDOVY"} <= kody
    assert "NABOR_TECHNIKA" not in kody
    assert v["ico"] == "12345679"
    assert v["telefony"] == ["+420 555 123 456"]
    assert v["emaily"] == ["info@hotel-vzor.example.com"]
    assert v["skore"] == 25 + 20 + 10 + 10
    desigo = next(s for s in v["signaly"] if s["kod"] == "MAR_SYSTEM")
    assert "Desigo" in desigo["dukaz"]          # úryvek z původního textu s diakritikou


async def test_skenuj_firmu_projde_podstranky_jen_na_stejnem_webu():
    navstiveno = []
    stranky = {"https://hotel-vzor.example.com": HOMEPAGE,
               "https://hotel-vzor.example.com/kariera": KARIERA,
               "https://hotel-vzor.example.com/o-nas": "<p>Kontakt</p>"}

    async def fetch(url):
        navstiveno.append(url)
        return (200, stranky[url]) if url in stranky else (404, "")

    v = await skenuj_firmu("https://hotel-vzor.example.com", "hotel-vzor.example.com", fetch)
    assert v["stav"] == "ok"
    assert "NABOR_TECHNIKA" in {s["kod"] for s in v["signaly"]}
    assert all("jinde.example.org" not in u for u in navstiveno)
    assert len(navstiveno) <= 3


async def test_nedostupny_web():
    async def fetch(url):
        return 0, ""
    v = await skenuj_firmu("", "nikde.example.com", fetch)
    assert v["stav"] == "nedostupny" and v["skore"] == 0 and v["chyba"]
