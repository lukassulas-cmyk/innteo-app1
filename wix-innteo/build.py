#!/usr/bin/env python3
"""Sestaví verzi kalkulačky TČ Kompas pro web www.innteo.net (Wix, statické soubory).

Vstup:  tc/index.html, tc/podminky.html, tc/fonts, tc/img, tc/og.png
Výstup: wix-innteo/dist/  (kalkulacka.html, prihlaseni.html, obchodni-podminky.html, kalkulacka/...)

Rozdíly proti verzi na GitHub Pages:
- PRO se odemyká zaplaceným tarifem Wix Pricing Plans (přihlášený člen), licenční klíč zůstává jako záloha,
- nákup přes Wix checkout (karta, Wix Payments),
- poptávka se ukládá do formuláře „Poptávka INNTEO“ ve Wix Forms,
- odkazy a kontakty INNTEO (info@innteo.net, +420 602 705 240).
"""
import os, re, shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TC = os.path.join(ROOT, 'tc')
OUT = os.path.join(ROOT, 'wix-innteo', 'dist')
SITE = 'https://www.innteo.net'

OG = os.environ.get('OG_URL', 'https://www.innteo.net/img/og-innteo.png')
LOGO = '<span class="inl" aria-label="INNTEO"><img src="/img/innteo-word.png" alt="INNTEO" width="31" height="12"><img src="/img/innteo-fan.png" alt="" width="12" height="12"></span>'
CSS_SITE = """/* vzhled webu innteo.net */
:root[data-theme=dark]{--bg:#070a12;--soft:#0b101b;--card:#0f1523;--line:#1c2435;--ink:#eef2f7;--muted:#9aa6b8;--brand-soft:#2a0d10;--blue-soft:#0e1b2e;--navy:#05070d}
h1,h2,h3,h4,.q,.price,.bigv,.mbig,.areaout,.kpi b,.logo{font-family:"Space Grotesk",Inter,system-ui,sans-serif}
.nav{background:rgba(7,10,18,.82)}.inl{display:inline-flex;align-items:center}.inl img{height:12px;width:auto;display:block}
"""
FONTS = '<link rel="preconnect" href="https://fonts.bunny.net">\n<link href="https://fonts.bunny.net/css?family=inter:400,500,600,700|space-grotesk:500,600,700&display=swap" rel="stylesheet">'
PLANS = {'home': '1319f02d-141d-4cb5-9603-e7a7ff2b8c5a', 'firmM': '26e0d7b3-a26e-497e-bb16-80c43e086e34', 'firmY': 'cad8cef2-ae1b-48d0-829b-e4b22077467d'}


def rep(s, a, b, count=1):
    n = s.count(a)
    assert n == count, f'očekáváno {count}x, nalezeno {n}x: {a[:80]!r}'
    return s.replace(a, b)


def build_index():
    s = open(os.path.join(TC, 'index.html'), encoding='utf-8').read()
    # --- cesty a meta ---
    s = rep(s, '<meta property="og:url" content="https://lukassulas-cmyk.github.io/innteo-app1/tc/">', f'<meta property="og:url" content="{SITE}/kalkulacka.html">')
    s = rep(s, '<meta property="og:image" content="https://lukassulas-cmyk.github.io/innteo-app1/tc/og.png">', f'<meta property="og:image" content="{OG}">')
    s = rep(s, '<link rel="canonical" href="https://lukassulas-cmyk.github.io/innteo-app1/tc/">', f'<link rel="canonical" href="{SITE}/kalkulacka.html">')
    s = re.sub(r'<link rel="preload" href="fonts/[^>]+>', '<link rel="preconnect" href="https://fonts.bunny.net">\n<link href="https://fonts.bunny.net/css?family=inter:400,500,600,700|space-grotesk:500,600,700&display=swap" rel="stylesheet">', s, count=1)
    s = re.sub(r"@font-face\{font-family:Jakarta;[^\n]*\n", '', s)
    s = rep(s, 'Jakarta,system-ui', 'Inter,system-ui', 2)
    s = rep(s, '<html lang="cs">', '<html lang="cs" data-theme="dark">')
    s = rep(s, '<meta name="theme-color" content="#ffffff">', '<meta name="theme-color" content="#070a12">')
    s = re.sub(r'<link rel="icon" href="data:[^>]+>', '<link rel="icon" href="/img/favicon.png" type="image/png">', s, count=1)
    s = rep(s, '</style>', CSS_SITE + '</style>', 1)
    s = rep(s, '<script src="config.js"></script>', '<script src="/kalkulacka/config.js"></script>')
    s = re.sub(r'<img class="lgd"[^>]+><img class="lgl"[^>]+>', LOGO, s, count=1)
    s = re.sub(r'<img src="img/innteo-light.png"[^>]+>', LOGO, s, count=1)
    assert 'img/innteo-dark' not in s and 'img/innteo-light' not in s
    s = rep(s, 'href="podminky.html"', 'href="/obchodni-podminky.html"', 2)
    s = rep(s, 'href="soukromi.html"', 'href="/ochrana-osobnich-udaju.html"', 2)
    s = rep(s, '"provider":{"@type":"Organization","name":"INNTEO Sulas s.r.o.","email":"info@innteo.cz"}', '"provider":{"@type":"Organization","name":"INNTEO Sulas s.r.o.","email":"info@innteo.net","url":"https://www.innteo.net/"}')
    # --- účet v hlavičce ---
    s = rep(s, '<span id="plan" role="button" tabindex="0">PRO</span>', '<span id="plan" role="button" tabindex="0">PRO</span>\n    <span id="acct" class="acct"></span>')
    s = rep(s, '#burger{display:none;', '.acct{display:flex;align-items:center;gap:6px;font-weight:600;font-size:15px;min-height:40px}.acct a{text-decoration:none;color:var(--muted)}.acct a:hover{color:var(--ink)}.acct .who{max-width:12em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n#burger{display:none;')
    s = rep(s, '@media(max-width:980px){.menu{display:none;', '.menu a,.nav-r .btn,.acct{white-space:nowrap}#licLink{display:none!important}\n@media(max-width:1120px){.menu{display:none;')
    # --- licence + tarif Wix ---
    s = rep(s, "const isPro=()=>!!LIC&&!LIC.expired,isFirm=()=>isPro()&&LIC.p==='firma';",
            "const WX={pro:false,firm:false,member:null,plans:{},purchase:null,ready:false};\n"
            "const licOk=()=>!!LIC&&!LIC.expired;\n"
            "const isPro=()=>WX.pro||licOk(),isFirm=()=>WX.firm||(licOk()&&LIC.p==='firma');")
    s = re.sub(r"function keyDialog\(\)\{dialog\(isPro\(\)\?.*?\n  :`<h3>Aktivovat licenci</h3>",
               "function keyDialog(){const m=WX.member;dialog(WX.pro?`<h3>Váš tarif</h3><p><b>${WX.firm?'PRO Firma':'PRO Domácnost'}</b> je aktivní na účtu ${esc(m?.member?.loginEmail||m?.member?.displayName||'')}.</p><p class=\"muted small\">Tarif spravujete po přihlášení na webu INNTEO. Předplatné PRO Firma zrušíte kdykoli.</p><div class=\"actions\"><button class=\"btn\" type=\"button\" data-close>Hotovo</button><button class=\"btn ghost\" type=\"button\" id=\"wxOut\">Odhlásit se</button></div>`\n"
               "  :licOk()?`<h3>Vaše licence</h3><p><b>${LIC.p==='firma'?'PRO Firma':'PRO Domácnost'}</b> · ${esc(LIC.n)}<br><span class=\"muted\">${LIC.x?'Platí do '+new Date(LIC.x).toLocaleDateString('cs-CZ'):'Bez časového omezení'}</span></p><div class=\"actions\"><button class=\"btn\" type=\"button\" data-close>Hotovo</button><button class=\"btn ghost\" type=\"button\" id=\"keyOut\">Odebrat z tohoto zařízení</button></div>`\n"
               "  :`<h3>Aktivovat licenci</h3><p class=\"muted small\">Zaplatili jste PRO přes web? Stačí se <a href=\"/prihlaseni.html?returnTo=%2Fkalkulacka.html\">přihlásit</a>, odemkne se samo. Licenční klíč z e-mailu (po platbě na fakturu) vložte sem:</p>",
               s, count=1, flags=re.S)
    assert 'wxOut' in s, 'keyDialog nenahrazen'
    s = rep(s, '<p class="muted">Vložte licenční klíč z e-mailu. Začíná znaky TCP1-.</p>', '')
    s = rep(s, "  if(t.id==='keyOut'){", "  if(t.id==='wxOut'){$('dlg').close();WX.logout&&WX.logout('/kalkulacka.html').catch(()=>{});return}\n  if(t.id==='keyOut'){")
    # --- ceník: ceny z Wixu, nákup přes Wix checkout ---
    s = rep(s, "price:PR.home,per:'jednorázově, bez předplatného'", "price:PR.home,wp:'home',per:'jednorázově, bez předplatného'")
    s = rep(s, "price:billing==='y'?PR.firmY/12:PR.firmM,per:billing==='y'?'měsíčně, fakturováno '+fmt(PR.firmY)+' Kč ročně':'měsíčně, zrušíte kdykoli'",
            "price:billing==='y'?PR.firmY:PR.firmM,wp:billing==='y'?'firmY':'firmM',per:billing==='y'?'ročně, dva měsíce zdarma':'měsíčně, zrušíte kdykoli'")
    s = rep(s, "'Faktura pro firmu']}];", "'Doklad o platbě pro firmu']}];")
    s = rep(s, '<div class="price">${fmt(p.price)} <small>Kč</small></div>',
            '<div class="price">${p.wp&&WX.plans[CONFIG.wixPlans[p.wp]]?esc(WX.plans[CONFIG.wixPlans[p.wp]].price):fmt(p.price)+\' <small>Kč</small>\'}</div>')
    s = rep(s, '`<button class="btn ${p.star?\'\':\'sec2\'} wide" type="button" data-buy="${p.id}">Koupit ${p.n}</button>`',
            '`<button class="btn ${p.star?\'\':\'sec2\'} wide" type="button" data-buy="${p.id}" ${WX.purchase&&WX.purchase.getState().purchasingId?\'disabled\':\'\'}>${WX.purchase&&WX.purchase.getState().purchasingId===CONFIG.wixPlans[p.wp]?\'Přesměrovávám na platbu…\':\'Koupit \'+p.n}</button>`')
    s = rep(s, "$('plans').addEventListener('click',e=>{const b=e.target.closest('[data-buy]');if(!b)return;const id=b.dataset.buy,L=CONFIG.payLinks||{};",
            "$('plans').addEventListener('click',e=>{const b=e.target.closest('[data-buy]');if(!b)return;const id=b.dataset.buy,L=CONFIG.payLinks||{};\n"
            "  if(WX.purchase){const pid=CONFIG.wixPlans[id==='home'?'home':billing==='y'?'firmY':'firmM'];WX.purchase.purchase(pid,{thankYouPageUrl:location.origin+'/kalkulacka.html',postFlowUrl:location.origin+'/kalkulacka.html#cenik'}).catch(()=>toast(WX.purchase.getState().error||'Platbu se nepodařilo zahájit. Zkuste to prosím znovu.'));return}")
    s = rep(s, '<span><i data-i="file-text" data-s="18"></i>Faktura pro firmy</span>', '<span><i data-i="badge-check" data-s="18"></i>Odemkne se hned po platbě</span>')
    s = rep(s, '<span><i data-i="mail" data-s="18"></i>Licence e-mailem</span>', '<span><i data-i="mail" data-s="18"></i>Na fakturu: info@innteo.net</span>')
    s = rep(s, 'PRO odemknete licenčním klíčem, který vám přijde e-mailem.', 'PRO zaplatíte kartou a odemkne se vám hned po přihlášení.')
    # --- poptávka do Wix Forms ---
    s = rep(s, "  if(CONFIG.leadEndpoint){try{const res=await fetch(CONFIG.leadEndpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)});const j=await res.json().catch(()=>({}));sent=res.ok&&String(j.success)==='true'}catch{}}",
            "  try{sent=await sendWixLead({jmeno:data.jmeno,email:data.email,telefon:data.telefon,obec:data.obec,zprava:'Kalkulačka TČ Kompas: '+sum+(data.poznamka?'\\nPoznámka: '+data.poznamka:'')})}catch{}")
    s = rep(s, "/* ====== POPTÁVKA ====== */", """/* ====== POPTÁVKA (Wix Forms) ====== */
async function sendWixLead(d){
  const fs=await import('/js/wix/form-store.js'),F=CONFIG.wixForm,T=F.fields;
  const st=fs.createFormStore({formId:F.id});st.start();
  const form=await new Promise(res=>{const n=st.getState();if(n.form||n.errors[fs.FORM_ERROR])return res(n.form);const off=st.subscribe(x=>{if(x.form||x.errors[fs.FORM_ERROR]){off();res(x.form)}})});
  if(!form)return false;
  const v={[T.name]:d.jmeno||'',[T.email]:d.email||'',[T.phone]:d.telefon||'',[T.company]:'',[T.service]:'Tepelné čerpadlo',[T.object]:'Rodinný dům',[T.location]:d.obec||'',[T.message]:d.zprava||'',[T.consent]:true};
  if(S.done&&+S.area>0)v[T.area]=+S.area;
  st.reset();st.setValues(p=>({...p,...v}));
  const out=await st.submit();return out!==false;
}""")
    # --- napojení na Wix (člen, tarify) ---
    s = rep(s, "/* ====== START ====== */", """/* ====== WIX: účet a tarify ====== */
function renderSession(){const el=$('acct');if(!el)return;const m=WX.member;
  if(!WX.ready||!m||m.loading){el.innerHTML='';return}
  if(!m.loggedIn){el.innerHTML=`<a href="/prihlaseni.html?returnTo=${encodeURIComponent('/kalkulacka.html')}">${ic('house',16)} Přihlásit</a>`;return}
  const n=m.member?.firstName||m.member?.displayName||'Můj účet';el.innerHTML=`<span class="who">${esc(n)}</span><button class="btn ghost sm" type="button" id="wxOut2">Odhlásit</button>`}
$('acct').addEventListener('click',e=>{if(e.target.closest('#wxOut2'))WX.logout&&WX.logout('/kalkulacka.html').catch(()=>{})});
async function initWix(){
  try{
    const [ms,acc,pur,pl]=await Promise.all([import('/js/wix/member-store.js'),import('/js/wix/plan-access-store.js'),import('/js/wix/plan-purchase-store.js'),import('/js/wix/plans.js')]);
    const P=CONFIG.wixPlans,all=acc.createPlanAccessStore({planIds:[P.home,P.firmM,P.firmY]}),firm=acc.createPlanAccessStore({planIds:[P.firmM,P.firmY]});
    WX.purchase=pur.createPlanPurchaseStore();WX.logout=ms.logout;WX.ready=true;
    const sync=()=>{WX.member=ms.getMemberState();const was=WX.pro;WX.pro=all.getState().hasAccess;WX.firm=firm.getState().hasAccess;setBadge();renderSession();renderPro();renderPlans();if(!was&&WX.pro&&WX.justPaid)toast('PRO je aktivní – děkujeme!')};
    const feed=m=>{all.check({loggedIn:m.loggedIn,loading:m.loading});firm.check({loggedIn:m.loggedIn,loading:m.loading});sync()};
    ms.subscribeMember(feed);all.subscribe(sync);firm.subscribe(sync);WX.purchase.subscribe(renderPlans);
    feed(ms.getMemberState());
    pl.fetchPlansByIds([P.home,P.firmM,P.firmY],{locale:'cs-CZ'}).then(list=>{WX.plans=Object.fromEntries(list.map(p=>[p.id,p]));renderPlans()}).catch(()=>{});
  }catch(e){WX.ready=false;renderSession()}
}
{const q=new URLSearchParams(location.search);if(q.has('planOrderId')){WX.justPaid=true;history.replaceState(null,'',location.pathname+location.hash);
  setTimeout(()=>dialog(`<h3>Děkujeme za platbu!</h3><p class="muted">Tarif PRO je aktivní na vašem účtu a nástroje PRO se vám odemknou automaticky. Potvrzení vám přišlo e-mailem.</p><div class="actions"><a class="btn" href="#pro" data-close>Otevřít PRO nástroje</a></div>`),300)}}

/* ====== START ====== */""")
    s = rep(s, "update();renderWizard(false);renderPlans();", "update();renderWizard(false);renderPlans();initWix();")
    s = re.sub(r"if\(/zaplaceno/\.test\(location\.hash\)\)dialog\(.*?\);\n", "", s, count=1)
    assert 'FormSubmit' not in s
    return s


def build_terms():
    s = open(os.path.join(TC, 'podminky.html'), encoding='utf-8').read()
    s = rep(s, '<script src="config.js"></script>', '<script src="/kalkulacka/config.js"></script>')
    s = re.sub(r"@font-face\{\{?font-family:Jakarta;[^\n]*\n", '', s)
    s = rep(s, 'Jakarta,system-ui', 'Inter,system-ui')
    s = rep(s, '<script src="/kalkulacka/config.js"></script>', '<script src="/kalkulacka/config.js"></script>\n' + FONTS)
    s = rep(s, ':root{color-scheme:light dark;', ':root{color-scheme:dark;')
    s = rep(s, 'light-dark(#fff,#0b1320)', '#070a12')
    s = rep(s, '<nav><a href="./">Zpět na kalkulačku</a></nav>', '<nav><a href="/kalkulacka.html">Kalkulačka TČ</a> · <a href="/">INNTEO.net</a></nav>')
    s = rep(s, '<a href="./">', '<a href="/">')
    s = rep(s, 'na adrese lukassulas-cmyk.github.io/innteo-app1/tc/', 'na adrese www.innteo.net/kalkulacka.html')
    s = rep(s, '<p>Objednávku lze učinit platbou přes platební bránu nebo e-mailem na adresu provozovatele. Smlouva je uzavřena zaplacením ceny (platba kartou) nebo potvrzením objednávky provozovatelem (platba na fakturu).</p>',
            '<p>Objednávku lze učinit na webu (zákazník se zaregistruje nebo přihlásí a zaplatí tarif PRO přes platební bránu Wix) nebo e-mailem na adresu provozovatele. Smlouva je uzavřena zaplacením ceny (platba kartou) nebo potvrzením objednávky provozovatelem (platba na fakturu).</p>')
    s = rep(s, '<p>Licenční klíč zašle provozovatel e-mailem zpravidla do 24 hodin od připsání platby. Licence se aktivuje vložením klíče do služby („Mám licenci“). Licence je vázána na držitele a nesmí být dále šířena.</p>',
            '<p>Při platbě kartou přes web se placené funkce zpřístupní ihned po zaplacení na účtu zákazníka (po přihlášení). Při platbě na fakturu zašle provozovatel licenční klíč e-mailem zpravidla do 24 hodin od připsání platby. Licence je vázána na držitele a nesmí být dále šířena.</p>')
    s = rep(s, '<p>Měsíční předplatné lze kdykoli zrušit e-mailem; licence pak platí do konce zaplaceného období.', '<p>Měsíční předplatné lze kdykoli zrušit v účtu zákazníka na webu nebo e-mailem; licence pak platí do konce zaplaceného období.')
    s = s.replace('<title>Obchodní podmínky – TČ Kompas</title>', '<title>Obchodní podmínky – TČ Kompas | INNTEO</title>\n<link rel="canonical" href="https://www.innteo.net/obchodni-podminky.html">')
    return s


LOGIN = r'''<!DOCTYPE html>
<html lang="cs">
<head>
<meta charset="UTF-8">
<title>Přihlášení – TČ Kompas | INNTEO</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<meta name="description" content="Přihlášení a registrace pro kalkulačku tepelného čerpadla TČ Kompas od INNTEO.">
<link rel="icon" href="/img/favicon.png">
<link rel="preconnect" href="https://fonts.bunny.net">
<link href="https://fonts.bunny.net/css?family=inter:400,500,600,700|space-grotesk:500,600,700&display=swap" rel="stylesheet">
<style>
:root{color-scheme:dark;--bg:#070a12;--card:#0f1523;--ink:#eef2f7;--muted:#9aa6b8;--line:#1c2435;--brand:#e4161c;--brand-d:#c10f15;--blue:light-dark(#1d5a95,#6fa9ff);--red:light-dark(#b8121a,#ff8d90);--green:light-dark(#0c8f4f,#3fd486)}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 Inter,system-ui,sans-serif;min-height:100vh;display:flex;flex-direction:column}
header{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:16px clamp(16px,4vw,40px)}
.logo{display:flex;align-items:center;gap:10px;text-decoration:none;color:inherit;font-weight:800;font-size:19px}
.logo small{display:block;font-weight:600;font-size:12px;color:var(--muted)}
header nav a{color:var(--muted);font-weight:600;text-decoration:none;font-size:15px}
main{flex:1;display:grid;place-items:center;padding:24px 16px 56px}
.card{width:100%;max-width:440px;background:var(--card);border:1px solid var(--line);border-radius:24px;padding:clamp(22px,5vw,36px);box-shadow:0 24px 60px -24px rgba(16,24,40,.25)}
h1{font-family:'Space Grotesk',Inter,sans-serif;font-size:28px;line-height:1.15;letter-spacing:-.02em;margin:0 0 6px}p{margin:0 0 16px}.muted{color:var(--muted)}
.tabs{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:4px;background:var(--bg);border-radius:12px;margin:18px 0 20px}
.tabs button{all:unset;text-align:center;padding:10px;border-radius:9px;font-weight:700;cursor:pointer;color:var(--muted)}
.tabs button[aria-selected=true]{background:var(--card);color:var(--ink);box-shadow:0 1px 6px rgba(16,24,40,.12)}
.tabs button:focus-visible{outline:3px solid var(--blue)}
label{display:block;font-weight:600;font-size:14px;margin:0 0 14px}label span{display:block;margin-bottom:6px}
input{width:100%;min-height:48px;padding:11px 14px;border:1.5px solid var(--line);border-radius:12px;background:var(--card);color:var(--ink);font:inherit;font-size:16px}
input:focus{outline:none;border-color:var(--blue);box-shadow:0 0 0 4px color-mix(in srgb,var(--blue) 18%,transparent)}
.row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
button.go{width:100%;min-height:50px;border:0;border-radius:12px;background:var(--brand);color:#fff;font:700 16px Inter,system-ui,sans-serif;cursor:pointer;margin-top:6px;box-shadow:0 6px 16px -6px rgba(228,22,28,.42)}
button.go:hover{background:var(--brand-d)}button.go:disabled{opacity:.6;cursor:default}
button.go:focus-visible{outline:3px solid var(--blue);outline-offset:2px}
.err{color:var(--red);font-size:14px;min-height:1.4em;margin:8px 0 0}
.note{background:var(--bg);border-radius:12px;padding:14px;font-size:14px}
[hidden]{display:none!important}
footer{text-align:center;font-size:13px;color:var(--muted);padding:20px}footer a{color:inherit}
</style>
</head>
<body>
<header>
  <a class="logo" href="/kalkulacka.html"><svg width="34" height="34" viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e4161c"/><stop offset="1" stop-color="#1d5a95"/></linearGradient></defs><rect width="32" height="32" rx="9" fill="url(#lg)"/><path d="M8 15.5 16 9l8 6.5V24H8z" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/><path d="M12 19.5c1.3-1.2 2.7-1.2 4 0s2.7 1.2 4 0" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg><span>TČ Kompas<small>od INNTEO</small></span></a>
  <nav><a href="/kalkulacka.html">Zpět na kalkulačku</a></nav>
</header>
<main>
  <div class="card">
    <h1 id="title">Váš účet TČ Kompas</h1>
    <p class="muted" id="lead">Přihlaste se a nástroje PRO se vám odemknou na každém zařízení.</p>
    <div class="tabs" role="tablist"><button type="button" role="tab" data-tab="in" aria-selected="true">Přihlásit se</button><button type="button" role="tab" data-tab="up" aria-selected="false">Nový účet</button></div>
    <form id="fIn" novalidate>
      <label><span>E-mail</span><input name="email" type="email" required autocomplete="email"></label>
      <label><span>Heslo</span><input name="password" type="password" required autocomplete="current-password"></label>
      <button class="go" type="submit">Přihlásit se</button>
      <p class="err" role="alert"></p>
    </form>
    <form id="fUp" novalidate hidden>
      <div class="row"><label><span>Jméno</span><input name="firstName" required autocomplete="given-name"></label><label><span>Příjmení</span><input name="lastName" autocomplete="family-name"></label></div>
      <label><span>E-mail</span><input name="email" type="email" required autocomplete="email"></label>
      <label><span>Heslo (aspoň 6 znaků)</span><input name="password" type="password" required minlength="6" autocomplete="new-password"></label>
      <button class="go" type="submit">Vytvořit účet</button>
      <p class="err" role="alert"></p>
    </form>
    <form id="fCode" novalidate hidden>
      <p class="note">Na váš e-mail jsme poslali ověřovací kód. Opište ho sem.</p>
      <label><span>Ověřovací kód</span><input name="code" required inputmode="numeric" autocomplete="one-time-code"></label>
      <button class="go" type="submit">Ověřit</button>
      <p class="err" role="alert"></p>
    </form>
    <p class="note" id="approval" hidden>Účet čeká na schválení. Jakmile ho schválíme, přijde vám e-mail.</p>
  </div>
</main>
<footer>INNTEO Sulas s.r.o. · <a href="/obchodni-podminky.html">Obchodní podmínky</a> · <a href="/ochrana-osobnich-udaju.html">Ochrana osobních údajů</a></footer>
<script type="module">
import { subscribeMember, getMemberState, login, register, verifyEmail } from "/js/wix/member-store.js";
const $ = (id) => document.getElementById(id);
const rt = new URLSearchParams(location.search).get("returnTo") || "/kalkulacka.html";
const back = rt.charAt(0) === "/" && rt.charAt(1) !== "/" ? rt : "/kalkulacka.html";
const forms = { in: $("fIn"), up: $("fUp"), code: $("fCode") };
const ERR = { invalidPassword: "Nesprávné heslo.", invalidEmail: "Účet s tímto e-mailem neexistuje.", emailAlreadyExists: "Účet s tímto e-mailem už existuje – přihlaste se.", resetPassword: "Je potřeba obnovit heslo. Napište nám na info@innteo.net." };
function showOnly(el) { [forms.in, forms.up, forms.code, $("approval")].forEach((x) => (x.hidden = x !== el)); document.querySelector(".tabs").hidden = el === forms.code || el === $("approval"); }
function tab(name) { document.querySelectorAll(".tabs button").forEach((b) => b.setAttribute("aria-selected", b.dataset.tab === name)); showOnly(forms[name]); }
document.querySelector(".tabs").addEventListener("click", (e) => { const b = e.target.closest("[data-tab]"); if (b) tab(b.dataset.tab); });
function show(r, form) {
  if (r.state === "SUCCESS") { location.assign(back); return; }
  if (r.state === "EMAIL_VERIFICATION_REQUIRED") { showOnly(forms.code); return; }
  if (r.state === "OWNER_APPROVAL_REQUIRED") { showOnly($("approval")); return; }
  form.querySelector(".err").textContent = ERR[r.errorCode] || r.error || "Nepodařilo se. Zkontrolujte údaje a zkuste to znovu.";
}
function bind(form, action) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const b = form.querySelector("button[type=submit]");
    b.disabled = true; form.querySelector(".err").textContent = "";
    action(form.elements).then((r) => show(r, form)).catch((err) => show({ state: "FAILURE", error: err && err.message ? err.message : String(err) }, form)).then(() => { b.disabled = false; });
  });
}
bind(forms.in, (f) => login(f.email.value.trim(), f.password.value));
bind(forms.up, (f) => register(f.email.value.trim(), f.password.value, { firstName: f.firstName.value.trim(), lastName: f.lastName.value.trim() }));
bind(forms.code, (f) => verifyEmail(f.code.value.trim()));
subscribeMember((s) => { if (!s.loading && s.loggedIn) location.replace(back); });
const s0 = getMemberState(); if (!s0.loading && s0.loggedIn) location.replace(back);
</script>
</body>
</html>
'''


def build_config():
    s = open(os.path.join(TC, 'config.js'), encoding='utf-8').read()
    s = rep(s, "  email: 'info@innteo.cz',", "  email: 'info@innteo.net',")
    s = rep(s, "  phone: '',          // např. '+420 777 000 000' – zobrazí se u poptávky", "  phone: '+420 602 705 240',")
    s = rep(s, "  site: 'https://lukassulas-cmyk.github.io/innteo-app1/tc/',", "  site: 'https://www.innteo.net/kalkulacka.html',")
    s = rep(s, "  leadEndpoint: 'https://formsubmit.co/ajax/info@innteo.cz',", "  leadEndpoint: '',")
    s = s.rstrip().rstrip('};').rstrip().rstrip(',') + ''',
  // Tarify Wix Pricing Plans (www.innteo.net → Správa webu → Cenové plány)
  wixPlans: { home: '%s', firmM: '%s', firmY: '%s' },
  // Formulář „Poptávka INNTEO“ ve Wix Forms
  wixForm: { id: 'f184d738-80ae-4652-8fd5-c6ef15f58f0a', fields: { name: 'jmeno_a_prijmeni_ks7yc2', email: 'e_mail_23i02e', phone: 'telefon_eogjdu', company: 'firma_vmr8ys', service: 'co_poptavate_lw4vxt', object: 'typ_objektu_t725z8', location: 'lokalita_po5av7', area: 'plocha_m_ukqdbs', message: 'zprava_21lpvb', consent: 'souhlasim_se_zpracovanim_osobn_flcppx' } }
};
''' % (PLANS['home'], PLANS['firmM'], PLANS['firmY'])
    return s


def main():
    if os.path.exists(OUT):
        shutil.rmtree(OUT)
    os.makedirs(os.path.join(OUT, 'kalkulacka'))
    html = build_index()
    # styly a skript do samostatných souborů (menší přenosy, lepší cache)
    i = html.index('<style>'); j = html.index('</style>', i)
    css = html[i + len('<style>'):j].strip('\n') + '\n'
    html = html[:i] + '<link rel="stylesheet" href="/kalkulacka/app.css">' + html[j + len('</style>'):]
    k = html.rindex('<script>\n{'); m = html.index('</script>', k)
    js = html[k + len('<script>\n'):m].strip('\n') + '\n'
    html = html[:k] + '<script src="/kalkulacka/app.js"></script>' + html[m + len('</script>'):]
    open(os.path.join(OUT, 'kalkulacka.html'), 'w', encoding='utf-8').write(html)
    open(os.path.join(OUT, 'kalkulacka', 'app.css'), 'w', encoding='utf-8').write(css)
    open(os.path.join(OUT, 'kalkulacka', 'app.js'), 'w', encoding='utf-8').write(js)
    open(os.path.join(OUT, 'obchodni-podminky.html'), 'w', encoding='utf-8').write(build_terms())
    open(os.path.join(OUT, 'prihlaseni.html'), 'w', encoding='utf-8').write(LOGIN)
    open(os.path.join(OUT, 'kalkulacka', 'config.js'), 'w', encoding='utf-8').write(build_config())
    for dp, _, fs in os.walk(OUT):
        for f in fs:
            p = os.path.join(dp, f)
            print(os.path.relpath(p, OUT), os.path.getsize(p))


if __name__ == '__main__':
    main()
