# TČ Kompas na www.innteo.net (Wix)

Verze kalkulačky pro firemní web innteo.net. Sestavuje se z `tc/` skriptem:

```bash
OG_URL='https://static.wixstatic.com/media/6d9328_27aa346e509f4f7c84084fc6f3fd23b3~mv2.png' python3 wix-innteo/build.py
```

Výstup v `wix-innteo/dist/` se nahrává na Wix (web „INNTEO Sulas – HVAC“, nahraný ze souborů):

| Soubor | Adresa |
|---|---|
| `kalkulacka.html` | https://www.innteo.net/kalkulacka.html |
| `prihlaseni.html` | https://www.innteo.net/prihlaseni.html |
| `obchodni-podminky.html` | https://www.innteo.net/obchodni-podminky.html |
| `kalkulacka/config.js` | nastavení: tarify, formulář, kontakty |

Placení: Wix Pricing Plans (PRO Domácnost 199 Kč jednorázově, PRO Firma 490 Kč měsíčně / 4 900 Kč ročně),
přihlášení zákazníků přes Wix Members, poptávky do formuláře „Poptávka INNTEO“ ve Wix Forms.
Správa: https://manage.wix.com/dashboard/7be4411a-9981-47b6-bb7c-4f79d98e9fd0/pricing-plans
