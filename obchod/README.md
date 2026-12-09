# INNTEO: lovec příležitostí pro MaR

Sellbird (open-source obchodní asistent nad Claude) upravený pro český trh
měření a regulace. Najde firmy a budovy, kde je potřeba MaR, připraví seznam
k obvolání s důvodem a první větou a e-mail napíše až tomu, kdo v telefonu
souhlasil.

```
obchod/
├── home/                  ← "domov" Sellbirdu: nastavení, skilly, data
│   ├── sellbird.yaml      ← persona, cílové obory, region, odesílání
│   ├── skills/            ← české skilly (MaR, HVAC, české zákony)
│   ├── souhlasy.vzor.txt  ← vzor seznamu souhlasů (skutečný souhlasy.txt je v .gitignore)
│   └── data/              ← databáze a seznamy k volání (v .gitignore)
└── innteo_sellbird/       ← rozšíření Sellbirdu (Python), s testy
```

## Jak to funguje

1. **Najít firmy**: `sellbird discover` hledá v OpenStreetMap (zdarma) podle českých
   oborů ze `sellbird.yaml`: správci nemovitostí, hotely, školy, domovy pro seniory,
   sportovní haly, výroba, stavební firmy, VZT firmy…
2. **Sken webu**: `sellbird innteo-sken` projde web každé firmy (domovská stránka,
   kariéra, o nás) a hledá signály:

   | Signál | Body | Co to znamená |
   |---|---|---|
   | NABOR_TECHNIKA | 30 | hledají technika údržby / MaR / energetika: chybí kapacita |
   | REKONSTRUKCE | 25 | rekonstrukce, modernizace, nová budova: chystá se projekt |
   | MAR_SYSTEM | 20 | mají Desigo, Domat, Teco, Honeywell…: servis a úpravy |
   | USPORY_ENERGIE | 15 | řeší energie, audit, ESG |
   | DOTACE | 10 | OP TAK, Modernizační fond, NZÚ |
   | TECHNOLOGIE_BUDOVY | 10 | VZT, chlazení, kotelna, tepelná čerpadla |
   | telefon na webu | 10 | je kam volat |

   Najde i IČO, firemní telefony a obecné e-maily (info@, servis@), nikdy osobní.
3. **ARES**: `sellbird innteo-ares` podle IČO doplní obchodní jméno, sídlo a jednatele
   z veřejného rejstříku.
4. **Seznam k volání**: `sellbird innteo-volani` vytvoří CSV pro Excel a HTML do mobilu
   nebo k tisku: skóre, komu volat, proč, první věta hovoru, důkaz z webu.
5. **Voláte vy** (tahák: `home/skills/telefonni_scenar.md`). Kdo chce podklady
   e-mailem: `sellbird innteo-souhlas jan@firma.cz --poznamka "telefon, p. Novák"`.
6. **E-mail**: Sellbird napíše český e-mail podle `email_rules.md`. Čeká v Outboxu na
   vaše schválení a odejde jen na adresu ze `souhlasy.txt`. Ostatní drží s důvodem
   "čeká na souhlas".

Kroky 2 a 3 běží i samy v každém cyklu `sellbird run` (pár firem za cyklus).
Koncepty s frázemi typu "neváhejte nás kontaktovat" nebo "komplexní řešení"
dostanou v Outboxu upozornění.

## Instalace

Potřebujete Python 3.11+, Claude Code (`claude login`) a předplatné Claude.

```bash
git clone https://github.com/ethanplusai/sellbird.git   # nebo rozbalený sellbird-main.zip
cd sellbird && python3 -m venv .venv && source .venv/bin/activate
pip install -e .
pip install -e /cesta/k/innteo-app1/obchod/innteo_sellbird

export SELLBIRD_HOME=/cesta/k/innteo-app1/obchod/home
cp home/souhlasy.vzor.txt home/souhlasy.txt   # nebo ho vytvoří první innteo-souhlas
```

Do `home/.env` dejte přístup k odesílací schránce (SMTP_HOST, SMTP_USERNAME,
SMTP_PASSWORD, IMAP_HOST…) a aspoň jeden klíč k ověřování e-mailů (REOON_API_KEY).

## Každodenní práce

```bash
sellbird signals --confirm free        # jednou: zapnout bezplatné signály
sellbird discover                      # najít firmy (OpenStreetMap, zdarma)
sellbird innteo-sken --limit 50        # signály z webů
sellbird innteo-ares                   # jednatelé z ARES
sellbird innteo-volani --min-skore 20 --jen-s-telefonem
#   → home/data/volani/volani-RRRR-MM-DD.csv a .html
sellbird innteo-souhlas jan@firma.cz --poznamka "telefon 9. 12., p. Novák"
sellbird dashboard                     # Outbox: zkontrolovat a schválit e-maily
```

## Co doplnit, než pošlete první e-mail

V `home/sellbird.yaml` (hledejte `DOPLNIT`):

- [ ] `persona.name`: kdo e-maily podepisuje
- [ ] `persona.email`: odesílací schránka (doporučuji samostatnou doménu, ne hlavní)
- [ ] `icp.geography` a `icp.geo_coordinates`: váš region (teď ukázkově 5 krajských měst)
- [ ] `channels.email.provider` a údaje v `.env`
- [ ] `compliance.postal_address`: firma, adresa, IČO (zákon vyžaduje identifikaci odesílatele)
- [ ] nabídku zdarma (prohlídka regulace s písemným seznamem úprav): opravdu ji tak chcete?
- [ ] `home/skills/product_knowledge.md`: ceny, reference, značky, se kterými umíte

## Zákon (stručně, není to právní rada)

- **E-mail**: zákon č. 480/2004 Sb., § 7. Obchodní sdělení e-mailem jen se
  souhlasem, i firmám. Výjimka: vlastní zákazníci a podobné služby. Proto e-mail až
  po telefonu, souhlas zapsaný v `souhlasy.txt` s datem a jménem.
- **Telefon**: volejte na firemní čísla z webu, ne na soukromé mobily.
  Kdo řekne ne, patří do `compliance.do_not_contact` v `sellbird.yaml`.
- **GDPR**: jména jednatelů jsou veřejná (rejstřík), ale i tak jen to, co k volání
  potřebujete, a smazat, kdo o to požádá.
- `souhlasy.txt`, databáze a seznamy obsahují údaje skutečných lidí a jsou v `.gitignore`.

## Známá omezení

- Struktura odpovědí ARES (názvy polí statutárních orgánů) je napsaná podle
  dokumentace, naostro z tohoto prostředí ověřená nebyla (síť sem ARES nepouštěla).
  Když `innteo-ares` nenajde jednatele u firmy, kde v rejstříku jsou, pošlete mi
  ukázku odpovědi a upravím `ares.py`.
- Sken je jen regulární výrazy nad textem: může něco přehlédnout nebo najít slovo
  v jiném smyslu. Proto má každý signál důkaz (úryvek a odkaz), zkontrolujte ho
  před hovorem.
- OpenStreetMap nemá všechny firmy. Pro víc firem jde v Sellbirdu přidat placený
  zdroj (DataForSEO, Serper).

## Testy

```bash
cd obchod/innteo_sellbird && pip install pytest pytest-asyncio && python -m pytest -q
```
