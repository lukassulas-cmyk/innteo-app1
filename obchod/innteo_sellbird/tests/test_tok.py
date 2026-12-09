"""Celý tok nad dočasnou databází: sken → ARES → seznam k volání → štítky stylu."""

import csv

import aiosqlite
from sellbird.state import StateManager

from innteo_sellbird import cz, db, styl
from innteo_sellbird.volani import sestav_seznam, zapis_csv, zapis_html

SIGNALY = [
    {"kod": "NABOR_TECHNIKA", "popis": "hledají technika", "hodnota": "hledame technika udrzby",
     "dukaz": "Hledáme technika údržby budov", "url": "https://a.example.com/kariera", "vaha": 30},
    {"kod": "MAR_SYSTEM", "popis": "mají systém MaR", "hodnota": "desigo",
     "dukaz": "systém Desigo", "url": "https://a.example.com/", "vaha": 20},
]


async def _db(tmp_path):
    state = StateManager(str(tmp_path / "sellbird.db"))
    await state.init_db()
    async with aiosqlite.connect(state.db_path) as c:
        await c.executemany("INSERT INTO companies (id, name, website, domain, industry, location) "
                            "VALUES (?, ?, ?, ?, ?, ?)",
                            [("c1", "Hotel A", "https://a.example.com", "a.example.com", "hotel", "Brno"),
                             ("c2", "Škola B", "", "b.example.com", "school", "Brno"),
                             ("c3", "Blokovaná C", "", "c.example.com", "", "")])
        await c.execute("INSERT INTO prospects (id, company_id, first_name, last_name, title, "
                        "personalization_notes) VALUES ('p1', 'c1', 'Eva', 'Vzorová', 'Facility manager', "
                        "'Starší poznámka')")
        await c.commit()
    return state.db_path


async def test_sken_ares_volani(tmp_path):
    path = await _db(tmp_path)
    assert {f["id"] for f in await db.firmy_ke_skenu(path, 10)} == {"c1", "c2", "c3"}

    await db.ulozit_sken(path, "c1", {"signaly": SIGNALY, "ico": "12345679", "skore": 60,
                                      "telefony": ["+420 555 123 456"], "emaily": ["info@a.example.com"],
                                      "stav": "ok", "chyba": ""})
    await db.ulozit_sken(path, "c2", {"signaly": [], "skore": 0, "stav": "nedostupny", "chyba": "web neodpověděl"})
    await db.ulozit_sken(path, "c3", {"signaly": SIGNALY[:1], "skore": 40, "telefony": ["+420 555 000 111"],
                                      "stav": "ok", "chyba": ""})
    assert await db.firmy_ke_skenu(path, 10) == []

    # poznámky pro Writera: starší text zůstane, blok INNTEO jen jednou
    await db.ulozit_sken(path, "c1", {"signaly": SIGNALY, "ico": "", "skore": 60,
                                      "telefony": ["+420 555 123 456"], "stav": "ok", "chyba": ""})
    async with aiosqlite.connect(path) as c:
        (poznamky,) = await (await c.execute(
            "SELECT personalization_notes FROM prospects WHERE id='p1'")).fetchone()
    assert poznamky.startswith("Starší poznámka\n[INNTEO MaR] ")
    assert poznamky.count("[INNTEO MaR]") == 1 and "[hiring]" in poznamky

    k_ares = await db.firmy_k_ares(path, 10)
    assert [f["ico"] for f in k_ares] == ["12345679"]        # prázdné IČO nepřepíše uložené
    await db.ulozit_ares(path, "c1", "Hotel A s.r.o.", "Vzorová 1, Brno",
                         [{"jmeno": "Jana Vzorová", "funkce": "jednatel", "organ": ""}])
    assert await db.firmy_k_ares(path, 10) == []

    firmy = await db.podklady_k_volani(path)
    radky = sestav_seznam(firmy, min_skore=10, blokovane=["@c.example.com"])
    assert [r["firma"] for r in radky] == ["Hotel A s.r.o."]
    r = radky[0]
    assert r["telefon"] == "+420 555 123 456"
    assert "Jana Vzorová" in r["komu"] and "Eva Vzorová" in r["komu"]
    assert "technika" in r["uvodni_veta"]
    assert r["rejstrik"].endswith("ico=12345679")

    vse = sestav_seznam(firmy)
    assert [x["skore"] for x in vse] == sorted((x["skore"] for x in vse), reverse=True)

    zapis_csv(radky, tmp_path / "out" / "volani.csv")
    with open(tmp_path / "out" / "volani.csv", encoding="utf-8-sig", newline="") as f:
        tabulka = list(csv.reader(f, delimiter=";"))
    assert tabulka[0][0] == "Skóre" and tabulka[0][-1] == "Souhlas s e-mailem"
    assert tabulka[1][1] == "Hotel A s.r.o."

    zapis_html(radky + [dict(r, firma="<script>x</script>")], tmp_path / "out" / "volani.html")
    stranka = (tmp_path / "out" / "volani.html").read_text(encoding="utf-8")
    assert "Hotel A s.r.o." in stranka and "<script>x" not in stranka and 'href="tel:+420555123456"' in stranka


async def test_stitky_stylu(tmp_path):
    path = await _db(tmp_path)
    async with aiosqlite.connect(path) as c:
        await c.executemany("INSERT INTO outbox (id, kind, subject, body, status, error) VALUES (?, ?, ?, ?, ?, ?)",
                            [("o1", "sequence", "Nabídka", "Nabízíme komplexní řešení.", "pending_review", ""),
                             ("o2", "sequence", "Prohlídka", "Posílám termín.", "pending_review", ""),
                             ("o3", "sequence", "Jiná chyba", "Neváhejte se ozvat", "pending_review", "cizí"),
                             ("o4", "sequence", "Odeslaný", "komplexní řešení", "sent", "")])
        await c.commit()

    assert await styl.oznac_koncepty(path) == {"oznaceno": 1, "odznaceno": 0}
    assert await styl.oznac_koncepty(path) == {"oznaceno": 0, "odznaceno": 0}
    async with aiosqlite.connect(path) as c:
        chyby = dict(await (await c.execute("SELECT id, error FROM outbox")).fetchall())
    assert chyby["o1"].startswith(styl.ZNACKA) and chyby["o2"] == "" and chyby["o3"] == "cizí"

    async with aiosqlite.connect(path) as c:
        await c.execute("UPDATE outbox SET body = 'Posílám termín prohlídky.' WHERE id = 'o1'")
        await c.commit()
    assert await styl.oznac_koncepty(path) == {"oznaceno": 0, "odznaceno": 1}


def test_ceske_zaplaty():
    assert cz.pridej_osm_obory()
    assert cz.pridej_ceske_odkazy()
