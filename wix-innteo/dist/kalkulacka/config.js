/* ==== NASTAVENÍ PROVOZOVATELE – TČ Kompas ====
   Tady se mění všechno, co se týká firmy a plateb. Ostatní soubory na to jen odkazují. */
window.TC_CONFIG = {
  product: 'TČ Kompas',
  company: 'INNTEO Sulas s.r.o.',
  ico: '',            // IČO – doplňte, zobrazí se v patičce a v obchodních podmínkách
  address: '',        // sídlo firmy, např. 'Ulice 1, 110 00 Praha'
  email: 'info@innteo.net',
  phone: '+420 602 705 240',
  site: 'https://www.innteo.net/kalkulacka.html',
  // Odkazy na platební bránu (Stripe Payment Links / GoPay / Comgate). Prázdné = objednávka na fakturu e-mailem.
  payLinks: { home: '', firmM: '', firmY: '' },
  // Kam se odesílají poptávky (FormSubmit – první poptávka pošle na e-mail aktivační odkaz).
  leadEndpoint: '',
  // Veřejný klíč pro ověření licencí (soukromý klíč má jen provozovatel).
  pubKey: { kty: 'EC', crv: 'P-256', x: 'LJzDUF1r2SmdDubRrUDP5eIcuXDaM-GWZJLkGFHeYtQ', y: 'GBzFs84dJvyTbgKWDofKhGCMdDegCSni4JJTncqmOis' },
  prices: { home: 199, firmM: 490, firmY: 4900 },
  // Tarify Wix Pricing Plans (www.innteo.net → Správa webu → Cenové plány)
  wixPlans: { home: '1319f02d-141d-4cb5-9603-e7a7ff2b8c5a', firmM: '26e0d7b3-a26e-497e-bb16-80c43e086e34', firmY: 'cad8cef2-ae1b-48d0-829b-e4b22077467d' },
  // Formulář „Poptávka INNTEO“ ve Wix Forms
  wixForm: { id: 'f184d738-80ae-4652-8fd5-c6ef15f58f0a', fields: { name: 'jmeno_a_prijmeni_ks7yc2', email: 'e_mail_23i02e', phone: 'telefon_eogjdu', company: 'firma_vmr8ys', service: 'co_poptavate_lw4vxt', object: 'typ_objektu_t725z8', location: 'lokalita_po5av7', area: 'plocha_m_ukqdbs', message: 'zprava_21lpvb', consent: 'souhlasim_se_zpracovanim_osobn_flcppx' } }
};
