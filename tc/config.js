/* ==== NASTAVENÍ PROVOZOVATELE – TČ Kompas ====
   Tady se mění všechno, co se týká firmy a plateb. Ostatní soubory na to jen odkazují. */
window.TC_CONFIG = {
  product: 'TČ Kompas',
  company: 'INNTEO Sulas s.r.o.',
  ico: '',            // IČO – doplňte, zobrazí se v patičce a v obchodních podmínkách
  address: '',        // sídlo firmy, např. 'Ulice 1, 110 00 Praha'
  email: 'info@innteo.cz',
  phone: '',          // např. '+420 777 000 000' – zobrazí se u poptávky
  site: 'https://lukassulas-cmyk.github.io/innteo-app1/tc/',
  // Odkazy na platební bránu (Stripe Payment Links / GoPay / Comgate). Prázdné = objednávka na fakturu e-mailem.
  payLinks: { home: '', firmM: '', firmY: '' },
  // Kam se odesílají poptávky (FormSubmit – první poptávka pošle na e-mail aktivační odkaz).
  leadEndpoint: 'https://formsubmit.co/ajax/info@innteo.cz',
  // Veřejný klíč pro ověření licencí (soukromý klíč má jen provozovatel).
  pubKey: { kty: 'EC', crv: 'P-256', x: 'LJzDUF1r2SmdDubRrUDP5eIcuXDaM-GWZJLkGFHeYtQ', y: 'GBzFs84dJvyTbgKWDofKhGCMdDegCSni4JJTncqmOis' },
  prices: { home: 199, firmM: 490, firmY: 4900 }
};
