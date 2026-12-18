# Němčina do práce – odborná němčina pro řemeslníky

Samostatná aplikace (PWA + Android + iOS přes Capacitor). Obory: Stavba a BOZP (zdarma), elektrikář, chlaďař, instalatér, sádrokartonář.

| Soubor | Obsah |
|---|---|
| `www/index.html` | aplikace (obrazovky, logika, paywall) |
| `www/data.js` | slovíčka (formát `česky = německy`, po tématech), fráze, situace |
| `www/sw.js` | offline cache |
| `resources/` | ikona a úvodní obrazovka pro Android/iOS |
| `scripts/check.mjs` | kontrola před vydáním (`npm run check`) |

## Model zdarma / PRO

- Zdarma: celý obor Stavba a BOZP, prvních 8 slov z každého oboru, fráze „Na stavbě“, situace „První den na stavbě“, 3 dotazy na AI denně.
- PRO: 300 Kč / měsíc nebo 2 500 Kč / rok (v prototypu se platba neprovede).

## Vydání nové verze

1. Upravte `www/index.html` nebo `www/data.js`.
2. Zvyšte verzi na třech místech: `APP_VERSION` ve `www/index.html`, `VERSION` ve `www/sw.js`, `version` v `package.json`.
3. `npm run check`
4. Push → GitHub Actions *Němčina do práce – Android* sestaví APK (Actions → poslední běh → Artifacts).

## Google Play (jednorázově)

1. Vytvořit účet Google Play Console (25 USD).
2. Vygenerovat podpisový klíč (jednou, klíč a hesla bezpečně uschovat – bez nich nejde vydat aktualizaci):
   `keytool -genkeypair -v -keystore nemcina.keystore -alias nemcina -keyalg RSA -keysize 2048 -validity 10000`
3. Do GitHub → Settings → Secrets → Actions vložit:
   `NEMCINA_KEYSTORE_BASE64` (výstup `base64 -w0 nemcina.keystore`), `NEMCINA_KEYSTORE_PASSWORD`, `NEMCINA_KEY_ALIAS`, `NEMCINA_KEY_PASSWORD`.
4. Další build vytvoří i `.aab`, který se nahraje do Play Console (nejdřív interní testování).
