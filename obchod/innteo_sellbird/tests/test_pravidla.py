"""Souhlas se zasíláním (zákon 480/2004 Sb.) a české robotické fráze."""

from types import SimpleNamespace

from sellbird.send_hooks import Hold

from innteo_sellbird import pravidla
from innteo_sellbird.pravidla import ma_souhlas, nacti_souhlasy, roboticke_fraze


def test_nacti_souhlasy(tmp_path):
    soubor = tmp_path / "souhlasy.txt"
    soubor.write_text("# komentář\nIng.Novak@Firma.example.com  # telefon 1. 12.\n@druha.example.com\n\n",
                      encoding="utf-8")
    assert nacti_souhlasy(soubor) == {"ing.novak@firma.example.com", "druha.example.com"}
    assert nacti_souhlasy(tmp_path / "neni.txt") == set()


def test_ma_souhlas_adresa_a_domena():
    s = {"jan@firma.example.com", "druha.example.com"}
    assert ma_souhlas("JAN@firma.example.com", s)
    assert not ma_souhlas("petr@firma.example.com", s)
    assert ma_souhlas("kdokoli@druha.example.com", s)
    assert ma_souhlas("kdokoli@mail.druha.example.com", s)
    assert not ma_souhlas("kdokoli@nedruha.example.com", s)
    assert not ma_souhlas("", s) and not ma_souhlas("bez-zavinace", s)


def _check(kind, to):
    return SimpleNamespace(cold=(kind == "sequence"), item={"kind": kind, "to_email": to})


async def test_pravidlo_souhlas(tmp_path, monkeypatch):
    soubor = tmp_path / "souhlasy.txt"
    soubor.write_text("ano.example.com\n", encoding="utf-8")
    monkeypatch.setattr(pravidla, "soubor_souhlasu", lambda: soubor)

    vysledek = await pravidla.pravidlo_souhlas(_check("sequence", "a@ne.example.com"))
    assert isinstance(vysledek, Hold) and "480/2004" in vysledek.reason
    assert await pravidla.pravidlo_souhlas(_check("sequence", "a@ano.example.com")) is None
    assert await pravidla.pravidlo_souhlas(_check("reply", "a@ne.example.com")) is None


def test_roboticke_fraze():
    assert roboticke_fraze("Dobrý den, doufám, že se máte dobře. Nabízíme komplexní řešení.") == [
        "doufam, ze se mate dobre", "doufam, ze se mate", "komplexni reseni"]
    assert roboticke_fraze("Neváhejte nás kontaktovat") == ["nevahejte nas kontaktovat"]
    assert roboticke_fraze("Dobrý den, posílám návrh termínu prohlídky kotelny.") == []
