{
const CONFIG=window.TC_CONFIG||{email:'info@innteo.net',company:'INNTEO Sulas s.r.o.',payLinks:{},prices:{home:199,firmM:490,firmY:4900}};
const ICONS={"flame":"<path d=\"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4\" />","zap":"<path d=\"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z\" />","house":"<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />","thermometer-snowflake":"<path d=\"m10 20-1.25-2.5L6 18\" /> <path d=\"M10 4 8.75 6.5 6 6\" /> <path d=\"M10.585 15H10\" /> <path d=\"M2 12h6.5L10 9\" /> <path d=\"M20 14.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z\" /> <path d=\"m4 10 1.5 2L4 14\" /> <path d=\"m7 21 3-6-1.5-3\" /> <path d=\"m7 3 3 6h2\" />","snowflake":"<path d=\"m10 20-1.25-2.5L6 18\" /> <path d=\"M10 4 8.75 6.5 6 6\" /> <path d=\"m14 20 1.25-2.5L18 18\" /> <path d=\"m14 4 1.25 2.5L18 6\" /> <path d=\"m17 21-3-6h-4\" /> <path d=\"m17 3-3 6 1.5 3\" /> <path d=\"M2 12h6.5L10 9\" /> <path d=\"m20 10-1.5 2 1.5 2\" /> <path d=\"M22 12h-6.5L14 15\" /> <path d=\"m4 10 1.5 2L4 14\" /> <path d=\"m7 21 3-6-1.5-3\" /> <path d=\"m7 3 3 6h4\" />","mountain":"<path d=\"M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z\" />","mountain-snow":"<path d=\"m4.557 12.585 3.161 3.1a1 1 0 0 0 1.475-.082l1.835-2.248a1 1 0 0 1 1.49-.068l1.407 1.438a1 1 0 0 0 1.347.076l3.821-3.114\" /> <path d=\"M9.895 2.553a1 1 0 0 0-1.777-.021l-.06.135-6 17A1 1 0 0 0 3.001 21h18a1 1 0 0 0 .941-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z\" />","map-pin":"<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\" /> <circle cx=\"12\" cy=\"10\" r=\"3\" />","users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /> <path d=\"M16 3.128a4 4 0 0 1 0 7.744\" /> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /> <circle cx=\"9\" cy=\"7\" r=\"4\" />","waves":"<path d=\"M2 12q2.5 2 5 0t5 0 5 0 5 0\" /> <path d=\"M2 19q2.5 2 5 0t5 0 5 0 5 0\" /> <path d=\"M2 5q2.5 2 5 0t5 0 5 0 5 0\" />","heater":"<path d=\"M11 8c2-3-2-3 0-6\" /> <path d=\"M15.5 8c2-3-2-3 0-6\" /> <path d=\"M6 10h.01\" /> <path d=\"M6 14h.01\" /> <path d=\"M10 16v-4\" /> <path d=\"M14 16v-4\" /> <path d=\"M18 16v-4\" /> <path d=\"M20 6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3\" /> <path d=\"M5 20v2\" /> <path d=\"M19 20v2\" />","landmark":"<path d=\"M10 18v-7\" /> <path d=\"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z\" /> <path d=\"M14 18v-7\" /> <path d=\"M18 18v-7\" /> <path d=\"M3 22h18\" /> <path d=\"M6 18v-7\" />","hand-coins":"<path d=\"M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17\" /> <path d=\"m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9\" /> <path d=\"m2 16 6 6\" /> <circle cx=\"16\" cy=\"9\" r=\"2.9\" /> <circle cx=\"6\" cy=\"5\" r=\"3\" />","circle-off":"<path d=\"m2 2 20 20\" /> <path d=\"M8.35 2.69A10 10 0 0 1 21.3 15.65\" /> <path d=\"M19.08 19.08A10 10 0 1 1 4.92 4.92\" />","calculator":"<rect width=\"16\" height=\"20\" x=\"4\" y=\"2\" rx=\"2\" /> <line x1=\"8\" x2=\"16\" y1=\"6\" y2=\"6\" /> <line x1=\"16\" x2=\"16\" y1=\"14\" y2=\"18\" /> <path d=\"M16 10h.01\" /> <path d=\"M12 10h.01\" /> <path d=\"M8 10h.01\" /> <path d=\"M12 14h.01\" /> <path d=\"M8 14h.01\" /> <path d=\"M12 18h.01\" /> <path d=\"M8 18h.01\" />","check":"<path d=\"M20 6 9 17l-5-5\" />","chevron-right":"<path d=\"m9 18 6-6-6-6\" />","chevron-left":"<path d=\"m15 18-6-6 6-6\" />","arrow-right":"<path d=\"M5 12h14\" /> <path d=\"m12 5 7 7-7 7\" />","share-2":"<circle cx=\"18\" cy=\"5\" r=\"3\" /> <circle cx=\"6\" cy=\"12\" r=\"3\" /> <circle cx=\"18\" cy=\"19\" r=\"3\" /> <line x1=\"8.59\" x2=\"15.42\" y1=\"13.51\" y2=\"17.49\" /> <line x1=\"15.41\" x2=\"8.59\" y1=\"6.51\" y2=\"10.49\" />","file-text":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /> <path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /> <path d=\"M10 9H8\" /> <path d=\"M16 13H8\" /> <path d=\"M16 17H8\" />","lock":"<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" /> <path d=\"M7 11V7a5 5 0 0 1 10 0v4\" />","sparkles":"<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\" /> <path d=\"M20 2v4\" /> <path d=\"M22 4h-4\" /> <circle cx=\"4\" cy=\"20\" r=\"2\" />","shield-check":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /> <path d=\"m9 12 2 2 4-4\" />","leaf":"<path d=\"M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20\" /> <path d=\"M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13\" />","tree-pine":"<path d=\"m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7z\" /> <path d=\"M12 22v-3\" />","pickaxe":"<path d=\"m14 13-8.381 8.38a1 1 0 0 1-3.001-3L11 9.999\" /> <path d=\"M15.973 4.027A13 13 0 0 0 5.902 2.373c-1.398.342-1.092 2.158.277 2.601a19.9 19.9 0 0 1 5.822 3.024\" /> <path d=\"M16.001 11.999a19.9 19.9 0 0 1 3.024 5.824c.444 1.369 2.26 1.676 2.603.278A13 13 0 0 0 20 8.069\" /> <path d=\"M18.352 3.352a1.205 1.205 0 0 0-1.704 0l-5.296 5.296a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l5.296-5.296a1.205 1.205 0 0 0 0-1.704z\" />","fuel":"<path d=\"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5\" /> <path d=\"M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16\" /> <path d=\"M2 21h13\" /> <path d=\"M3 9h11\" />","package":"<path d=\"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z\" /> <path d=\"M12 22V12\" /> <polyline points=\"3.29 7 12 12 20.71 7\" /> <path d=\"m7.5 4.27 9 5.15\" />","piggy-bank":"<path d=\"M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z\" /> <path d=\"M16 10h.01\" /> <path d=\"M2 8v1a2 2 0 0 0 2 2h1\" />","trending-down":"<path d=\"M16 17h6v-6\" /> <path d=\"m22 17-8.5-8.5-5 5L2 7\" />","clock":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 6v6l4 2\" />","gauge":"<path d=\"m12 14 4-4\" /> <path d=\"M3.34 19a10 10 0 1 1 17.32 0\" />","wrench":"<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z\" />","phone":"<path d=\"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384\" />","mail":"<path d=\"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7\" /> <rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\" />","x":"<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />","minus":"<path d=\"M5 12h14\" />","plus":"<path d=\"M5 12h14\" /> <path d=\"M12 5v14\" />","info":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 16v-4\" /> <path d=\"M12 8h.01\" />","badge-check":"<path d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76\" /> <path d=\"m16 9-5.5 5.5L8 12\" />","building-2":"<path d=\"M10 12h4\" /> <path d=\"M10 8h4\" /> <path d=\"M14 21v-3a2 2 0 0 0-4 0v3\" /> <path d=\"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2\" /> <path d=\"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16\" />","sun":"<circle cx=\"12\" cy=\"12\" r=\"4\" /> <path d=\"M12 2v2\" /> <path d=\"M12 20v2\" /> <path d=\"m4.93 4.93 1.41 1.41\" /> <path d=\"m17.66 17.66 1.41 1.41\" /> <path d=\"M2 12h2\" /> <path d=\"M20 12h2\" /> <path d=\"m6.34 17.66-1.41 1.41\" /> <path d=\"m19.07 4.93-1.41 1.41\" />","menu":"<path d=\"M4 5h16\" /> <path d=\"M4 12h16\" /> <path d=\"M4 19h16\" />","pencil":"<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" /> <path d=\"m15 5 4 4\" />","printer":"<path d=\"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2\" /> <path d=\"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6\" /> <rect x=\"6\" y=\"14\" width=\"12\" height=\"8\" rx=\"1\" />","copy":"<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\" /> <path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\" />","folder-open":"<path d=\"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\" />","layout-grid":"<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\" /> <rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\" /> <rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\" /> <rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\" />","sliders-horizontal":"<path d=\"M10 5H3\" /> <path d=\"M12 19H3\" /> <path d=\"M14 3v4\" /> <path d=\"M16 17v4\" /> <path d=\"M21 12h-9\" /> <path d=\"M21 19h-5\" /> <path d=\"M21 5h-7\" /> <path d=\"M8 10v4\" /> <path d=\"M8 12H3\" />"};
const ic=(n,s=20)=>`<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]||''}</svg>`;
document.querySelectorAll('i[data-i]').forEach(el=>{el.outerHTML=ic(el.dataset.i,+el.dataset.s||20)});

const $=id=>document.getElementById(id);
const fmt=n=>Math.round(n).toLocaleString('cs-CZ');
const kc=n=>fmt(n)+' Kč';
const dec=(n,d=1)=>(+n).toLocaleString('cs-CZ',{maximumFractionDigits:d});
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
function toast(t){document.querySelector('.toast')?.remove();const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.innerHTML=ic('check',18)+'<span></span>';d.lastChild.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),3400)}

/* ====== DATA ====== */
const INS=[
  {id:'pas',n:'Pasivní nebo nízkoenergetický',d:'Silná izolace, rekuperace',q:.17,c:'A',col:'#12a150'},
  {id:'new',n:'Novostavba po roce 2010',d:'Moderní izolace a okna',q:.3,c:'B',col:'#4fa83f'},
  {id:'zat',n:'Zateplený starší dům',d:'Zateplená fasáda i nová okna',q:.4,c:'C',col:'#8db52f'},
  {id:'cast',n:'Částečně zateplený',d:'Nová okna nebo zateplená střecha',q:.55,c:'D',col:'#d9a913'},
  {id:'old',n:'Nezateplený, 1960–1995',d:'Původní okna, bez izolace',q:.75,c:'E',col:'#e57f17'},
  {id:'vold',n:'Starý dům před rokem 1960',d:'Cihla nebo kámen bez úprav',q:.95,c:'G',col:'#d63c22'}];
const REG=[
  {id:'niz',n:'Nížina do 300 m',d:'Praha, Brno, Ostrava, Polabí',te:-12,D:3400,ic:'map-pin'},
  {id:'str',n:'Pahorkatina 300–500 m',d:'Většina území ČR',te:-15,D:3700,ic:'mountain'},
  {id:'vys',n:'Vysočina 500–700 m',d:'Vysočina, podhůří',te:-17,D:4050,ic:'mountain-snow'},
  {id:'hor',n:'Hory nad 700 m',d:'Šumava, Krkonoše, Jeseníky',te:-19,D:4500,ic:'snowflake'}];
const FUEL={plyn:{n:'Zemní plyn',p:2.3},el:{n:'Elektřina – přímotop (D45d)',p:4.2},tc:{n:'Elektřina pro TČ (D56d/D57d)',p:3.9},uhli:{n:'Hnědé uhlí',p:1.4},drevo:{n:'Palivové dřevo',p:1.1},pelety:{n:'Pelety',p:1.5},propan:{n:'Propan',p:2.7}};
const SRC=[
  {id:'plynk',n:'Plyn – kondenzační kotel',d:'Kotel mladší 15 let',f:'plyn',eta:.95,fix:2600,co2:.2,ic:'flame'},
  {id:'plyns',n:'Plyn – starší kotel',d:'Atmosférický kotel',f:'plyn',eta:.8,fix:2600,co2:.2,ic:'flame'},
  {id:'el',n:'Elektřina',d:'Přímotopy nebo elektrokotel',f:'el',eta:1,fix:0,co2:.45,ic:'zap'},
  {id:'uhli',n:'Uhlí',d:'Kotel na tuhá paliva',f:'uhli',eta:.65,fix:1200,co2:.36,ic:'pickaxe'},
  {id:'drevo',n:'Dřevo',d:'Kotel nebo krbová kamna',f:'drevo',eta:.75,fix:1000,co2:.02,ic:'tree-pine'},
  {id:'pelety',n:'Pelety',d:'Automatický kotel',f:'pelety',eta:.88,fix:1500,co2:.03,ic:'package'},
  {id:'propan',n:'Propan',d:'Kotel se zásobníkem',f:'propan',eta:.92,fix:2500,co2:.23,ic:'fuel'}];
const EMIT=[
  {id:'flo',n:'Podlahové topení',d:'Teplota vody do 35 °C',air:4.1,gr:5.0,ic:'waves'},
  {id:'lt',n:'Nízkoteplotní radiátory',d:'Teplota vody do 45 °C',air:3.5,gr:4.4,ic:'heater'},
  {id:'rad',n:'Klasické radiátory',d:'Teplota vody 55 °C a více',air:2.9,gr:3.7,ic:'heater'}];
const SUP=[
  {id:'loan',n:'Bezúročný úvěr NZÚ',d:'Pro většinu domácností. Splácíte jen jistinu, bez úroků.',ic:'landmark'},
  {id:'light',n:'Dotace NZÚ Light',d:'Pro zranitelné domácnosti, např. důchodci nebo příjemci příspěvku na bydlení.',ic:'hand-coins'},
  {id:'none',n:'Bez podpory',d:'Z vlastních zdrojů nebo běžného úvěru.',ic:'circle-off'}];
const SIZES=[4,5,6,8,10,12,14,16,20,25,30];
const DEF={area:140,height:2.6,ins:'cast',region:'str',src:'plynk',persons:4,known:'',emitter:'lt',support:'loan',
  price:Object.fromEntries(Object.entries(FUEL).map(([k,v])=>[k,v.p])),
  airBase:150000,airKw:14000,grBase:260000,grKw:32000,subAir:150000,subGr:150000,loanMax:350000,loanYears:15,growth:3,
  rooms:[{n:'Obývací pokoj',a:32,h:2.6,t:21,w:28,o:8,fl:1,cl:0},{n:'Kuchyň',a:14,h:2.6,t:20,w:12,o:3,fl:1,cl:0},{n:'Ložnice',a:16,h:2.6,t:19,w:14,o:3,fl:0,cl:1},{n:'Koupelna',a:8,h:2.6,t:24,w:7,o:1,fl:0,cl:1}],
  brand:{name:'',contact:'',offer:''}};
let S=Object.assign(structuredClone(DEF),store.get('tc.state',{}));
S.price=Object.assign({},DEF.price,S.price||{});S.brand=Object.assign({},DEF.brand,S.brand||{});

/* ====== VÝPOČET ====== */
function calc(s){
  const ins=INS.find(x=>x.id===s.ins)||INS[3],reg=REG.find(x=>x.id===s.region)||REG[1];
  const em=EMIT.find(x=>x.id===s.emitter)||EMIT[1],src=SRC.find(x=>x.id===s.src)||SRC[0];
  const V=Math.max(20,+s.area||0)*Math.max(2,+s.height||2.6),dT=20-reg.te;
  let loss=V*ins.q*dT/1000;
  if(s.useRooms&&s.roomLoss)loss=s.roomLoss;
  const Qh=loss*24*reg.D/dT*.8,Qw=(+s.persons||0)*1100,Q=Qh+Qw;
  const pick=k=>SIZES.find(z=>z>=k*.95)||Math.ceil(k);
  const sizeAir=pick(loss+.15*(+s.persons||0)),sizeGr=pick(loss*.9+.15*(+s.persons||0));
  const P=s.price;
  const all=SRC.map(x=>({...x,cost:Q/x.eta*P[x.f]+x.fix,kwh:Q/x.eta,co2t:Q/x.eta*x.co2/1000}));
  let cur=all.find(x=>x.id===src.id);
  if(+s.known>0)cur={...cur,cost:+s.known,known:true};
  const tcCost=(h,w)=>{const e=Qh/h+Qw/Math.min(w,3.2);return {cost:e*P.tc+2500,kwh:e,co2t:e*.45/1000}};
  const air={...tcCost(em.air,2.8),scop:em.air,size:sizeAir,inv:s.airBase+s.airKw*sizeAir,sub:s.subAir,n:'TČ vzduch–voda'};
  const gr={...tcCost(em.gr,3.2),scop:em.gr,size:sizeGr,inv:s.grBase+s.grKw*sizeGr,sub:s.subGr,n:'TČ země–voda'};
  for(const t of [air,gr]){
    t.net=t.inv-(s.support==='light'?t.sub:0);t.save=cur.cost-t.cost;t.pay=t.save>0?t.net/t.save:Infinity;
    t.loan=s.support==='loan'?Math.min(t.net,t===gr?s.loanMax+50000:s.loanMax):0;t.rate=t.loan/(s.loanYears*12);t.co2save=cur.co2t-t.co2t;
  }
  return {loss,Qh,Qw,Q,ins,reg,em,cur,all,air,gr};
}
const yrs=p=>{if(!isFinite(p)||p>40)return 'nevrátí se';if(p<1)return 'do 1 roku';const v=Math.round(p*10)/10;return dec(v)+(v%1?' roku':v===1?' rok':v<5?' roky':' let')};
const kw=v=>dec(Math.round(v*10)/10)+' kW';

/* ====== PRŮVODCE ====== */
const STEPS=['Velikost domu','Zateplení','Lokalita','Současné topení','Domácnost','Financování','Výsledek'];
let step=S.done?6:0,lastR=null;
const opt=(k,x,lead)=>`<button type="button" class="opt" data-k="${k}" data-v="${x.id}" aria-pressed="${S[k]===x.id}">${lead}<span><b>${esc(x.n)}</b><small>${esc(x.d)}</small></span></button>`;
const rp=a=>((Math.min(400,Math.max(40,a))-40)/360*100).toFixed(1);
const icoBox=n=>`<span class="oi">${ic(n,22)}</span>`;
const ADV=[['price.plyn','Zemní plyn (Kč/kWh)'],['price.el','Elektřina přímotop (Kč/kWh)'],['price.tc','Elektřina pro TČ (Kč/kWh)'],['price.uhli','Uhlí (Kč/kWh)'],['price.drevo','Dřevo (Kč/kWh)'],['price.pelety','Pelety (Kč/kWh)'],['price.propan','Propan (Kč/kWh)'],['growth','Růst cen energií (% ročně)'],['airBase','TČ vzduch–voda: základ (Kč)'],['airKw','TČ vzduch–voda: za 1 kW (Kč)'],['grBase','TČ země–voda vč. vrtů: základ (Kč)'],['grKw','TČ země–voda: za 1 kW (Kč)'],['subAir','Dotace NZÚ Light vzduch–voda (Kč)'],['subGr','Dotace NZÚ Light země–voda (Kč)'],['loanMax','Max. bezúročný úvěr (Kč)'],['loanYears','Doba splácení (roky)']];
const getK=k=>k.split('.').reduce((o,p)=>o?.[p],S);
const setK=(k,v)=>{const p=k.split('.');let o=S;while(p.length>1)o=o[p.shift()];o[p[0]]=v};
const advHTML=open=>`<details class="adv" ${open?'open':''}><summary>${ic('sliders-horizontal',18)} Upřesnit ceny energií a investice</summary><div class="advg">${ADV.map(([k,l])=>`<label class="f"><span>${l}</span><input type="number" step="any" min="0" data-adv="${k}" value="${getK(k)}" inputmode="decimal"></label>`).join('')}</div><p class="small muted">Výchozí hodnoty jsou orientační ceny 2026 včetně DPH. Pro přesný výpočet zadejte ceny ze svého vyúčtování. Výsledek se přepočítá okamžitě.</p></details>`;

function body(){
  switch(step){
  case 0:return `<div class="q">Jak velký je váš dům?</div><p class="qsub">Počítejte jen vytápěnou plochu, bez garáže a nevytápěného sklepa.</p>
    <div class="lab">Vytápěná plocha</div><div class="areaout"><span id="areaOut">${fmt(S.area)}</span> <small>m²</small></div>
    <input type="range" id="areaR" min="40" max="400" step="5" value="${Math.min(400,Math.max(40,S.area))}" style="--p:${rp(S.area)}%" aria-label="Vytápěná plocha v m²">
    <div class="scale"><span>40 m²</span><span>400 m²</span></div>
    <div class="grid2 blk"><label class="f"><span>Přesná plocha (m²)</span><input type="number" id="areaN" min="20" max="2000" value="${S.area}" inputmode="numeric"></label>
    <div><div class="lab">Výška stropu</div><div class="chips">${[[2.5,'2,5 m'],[2.6,'2,6 m'],[2.8,'2,8 m'],[3,'3 m'],[3.3,'3,3 m a víc']].map(([v,l])=>`<button type="button" class="chip" data-h="${v}" aria-pressed="${S.height==v}">${l}</button>`).join('')}</div></div></div>`;
  case 1:return `<div class="q">Jak je dům zateplený?</div><p class="qsub">Vyberte, co nejlépe odpovídá. Písmeno je přibližná energetická třída.</p>
    <div class="opts">${INS.map(x=>opt('ins',x,`<span class="cls" style="background:${x.col}">${x.c}</span>`)).join('')}</div>`;
  case 2:return `<div class="q">Kde dům stojí?</div><p class="qsub">Podle nadmořské výšky určíme nejnižší výpočtovou teplotu a délku topné sezóny.</p>
    <div class="opts">${REG.map(x=>opt('region',{...x,d:x.d+' · '+String(x.te).replace('-','−')+'\u00a0°C'},icoBox(x.ic))).join('')}</div>`;
  case 3:return `<div class="q">Čím teď topíte?</div><p class="qsub">Porovnáme náklady s tepelným čerpadlem.</p>
    <div class="opts">${SRC.map(x=>opt('src',x,icoBox(x.ic))).join('')}</div>
    <label class="f blk" style="max-width:380px"><span>Kolik ročně platíte za topení a teplou vodu? (nepovinné)</span><input type="number" id="known" min="0" step="1000" value="${S.known}" placeholder="Nevím – odhadněte" inputmode="numeric"></label>`;
  case 4:return `<div class="q">Otopná soustava a domácnost</div><p class="qsub">Čím nižší teplota vody v topení, tím úspornější čerpadlo.</p>
    <div class="opts">${EMIT.map(x=>opt('emitter',x,icoBox(x.ic))).join('')}</div>
    <div class="blk"><div class="lab">Kolik lidí v domě žije?</div><div class="stepper"><button type="button" data-p="-1" aria-label="Ubrat osobu">${ic('minus')}</button><output id="pOut" aria-live="polite">${S.persons}</output><button type="button" data-p="1" aria-label="Přidat osobu">${ic('plus')}</button></div><p class="small muted" style="margin-top:6px">Podle toho počítáme spotřebu teplé vody.</p></div>`;
  case 5:return `<div class="q">Jak chcete čerpadlo financovat?</div><p class="qsub">Program Nová zelená úsporám 2026 nabízí bezúročný úvěr a pro některé domácnosti dotaci.</p>
    <div class="opts">${SUP.map(x=>opt('support',x,icoBox(x.ic))).join('')}</div>${advHTML(false)}`;
  }
  return results();
}
function resultsCore(){
  const r=lastR,a=r.air,p=a.pay,cls=a.save<=0||p>15?'no':p>8?'mid':'';
  const title=a.save<=0?'Tepelné čerpadlo se vám finančně nevyplatí':p<=8?'Ano, tepelné čerpadlo se vám vyplatí':p<=15?'Vyplatí se, s delší návratností':'Spíš ne – návratnost je dlouhá';
  const mSave=a.save/12,rows=[{n:r.cur.n+' (dnes)',c:r.cur.cost,cl:''},{n:'TČ vzduch–voda '+a.size+' kW',c:a.cost,cl:'tc'},{n:'TČ země–voda '+r.gr.size+' kW',c:r.gr.cost,cl:'tc'}],mx=Math.max(...rows.map(x=>x.c));
  return `<div class="verdict ${cls}"><span class="vi">${ic(cls?'info':'check',24)}</span><div><h3>${title}</h3><p>Dům potřebuje ročně asi ${fmt(r.Q)} kWh tepla. Dnes za něj platíte ${r.cur.known?'':'odhadem '}${kc(r.cur.cost)}, s čerpadlem vzduch–voda to bude ${kc(a.cost)}.</p></div></div>
  <div class="kpis">
    <div class="kpi g"><small>${ic('piggy-bank',16)} Úspora za rok</small><b>${a.save>0?kc(a.save):'0 Kč'}</b></div>
    <div class="kpi"><small>${ic('clock',16)} Návratnost</small><b>${yrs(p)}</b></div>
    <div class="kpi"><small>${ic('gauge',16)} Doporučené TČ</small><b>${a.size} kW</b></div>
    <div class="kpi"><small>${ic('thermometer-snowflake',16)} Tepelná ztráta</small><b>${kw(r.loss)}</b></div>
  </div>
  <div class="cols">
    <div class="panel"><h4>${ic('trending-down',18)} Roční náklady na teplo</h4><div class="bars">${rows.map(x=>`<div><div class="t"><span>${esc(x.n)}</span><b>${kc(x.c)}</b></div><div class="trk ${x.cl}"><i style="width:${(x.c/mx*100).toFixed(1)}%"></i></div></div>`).join('')}</div><p class="small muted" style="margin:12px 0 0">Včetně stálých plateb a servisu. Investice ${kc(a.inv)}${S.support==='light'?', po dotaci '+kc(a.net):''}.</p></div>
    <div class="panel"><h4>${ic('calculator',18)} Celkové náklady za 20 let</h4><svg id="chart" role="img" aria-label="Graf kumulovaných nákladů za 20 let"></svg><div class="legend"><span><i style="background:var(--red)"></i>Dnešní topení</span><span><i style="background:var(--blue)"></i>Vzduch–voda</span><span><i style="background:var(--muted)"></i>Země–voda</span></div></div>
  </div>
  <div class="cols">
    <div class="panel">${S.support==='loan'?`<h4>${ic('landmark',18)} Bezúročný úvěr NZÚ</h4><div class="bigv ${mSave>=a.rate?'good':''}">${kc(a.rate)} / měsíc</div><p class="small muted" style="margin:0">Úvěr ${kc(a.loan)} na ${S.loanYears} let. Úspora ${kc(mSave)} měsíčně ${mSave>=a.rate?'<b class="good">pokryje celou splátku</b> – čerpadlo se splácí samo.':'pokryje '+Math.max(0,Math.round(mSave/a.rate*100))+' % splátky.'}${a.net>a.loan?' Zbytek '+kc(a.net-a.loan)+' z vlastních zdrojů.':''}</p>`
      :S.support==='light'?`<h4>${ic('hand-coins',18)} Dotace NZÚ Light</h4><div class="bigv good">${kc(a.sub)}</div><p class="small muted" style="margin:0">Pro zranitelné domácnosti. Vlastní náklady po dotaci ${kc(a.net)}.</p>`
      :`<h4>${ic('circle-off',18)} Bez podpory</h4><div class="bigv">${kc(a.inv)}</div><p class="small muted" style="margin:0">Většina domácností může využít bezúročný úvěr NZÚ – změňte to v kroku Financování.</p>`}</div>
    <div class="panel"><h4>${ic('leaf',18)} Dopad na klima</h4><div class="bigv ${a.co2save>0?'good':''}">${a.co2save>0?'−':'+'}${dec(Math.abs(a.co2save))} t CO₂ ročně</div><p class="small muted" style="margin:0">Elektřina počítána s emisním faktorem 0,45 kg CO₂/kWh (mix ČR).</p></div>
  </div>`;
}
function results(){
  return `<div id="resCore">${resultsCore()}</div>${advHTML(false)}
  <div class="actions"><a class="btn" href="#nabidka">Získat nezávaznou nabídku ${ic('arrow-right',18)}</a><button class="btn sec2" type="button" id="share">${ic('share-2',18)} Sdílet výsledek</button><button class="btn sec2" type="button" id="toReport">${ic('file-text',18)} Report PDF</button><button class="btn ghost" type="button" id="edit">${ic('pencil',18)} Upravit zadání</button></div>`;
}
function renderSide(){
  $('sideSteps').innerHTML=STEPS.map((t,i)=>{const done=i!==step&&(i<step||(S.done&&i<6));return `<li class="${done?'done':''} ${i===step?'cur':''}"><button type="button" data-go="${i}" ${i===6&&!S.done?'disabled':''} ${i===step?'aria-current="step"':''}><span class="n">${done?ic('check',14):i+1}</span>${t}</button></li>`}).join('');
}
function renderWizard(focus){
  renderSide();
  const isRes=step===6;
  $('wiz').innerHTML=(isRes?'':`<div class="prog"><span>Krok ${step+1} z 6</span><div class="bar"><i style="width:${(step+1)/6*100}%"></i></div></div>`)
    +`<div>${body()}</div>`
    +(isRes?'':`<div class="foot"><button class="btn ghost" type="button" id="back" ${step===0?'style="visibility:hidden"':''}>${ic('chevron-left',18)} Zpět</button><button class="btn" type="button" id="next">${step===5?'Zobrazit výsledek':'Pokračovat'} ${ic('chevron-right',18)}</button></div>`);
  if(isRes){chartObs.disconnect();chartObs.observe($('chart'))}
  if(focus){const h=$('wiz').querySelector('.q,.verdict h3');if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}
    const w=document.querySelector('.wiz'),top=w.getBoundingClientRect().top;if(top<0||top>innerHeight*.4)w.scrollIntoView({block:'start'})}
}
function go(n){step=Math.max(0,Math.min(6,n));if(step===6)S.done=true;update();renderWizard(true)}
$('wiz').addEventListener('click',e=>{
  const o=e.target.closest('.opt');
  if(o){S[o.dataset.k]=o.dataset.v;o.parentElement.querySelectorAll('.opt').forEach(b=>b.setAttribute('aria-pressed',b===o));update();
    if(step===1||step===2){const s0=step;setTimeout(()=>{if(step===s0)go(step+1)},280)}return}
  const h=e.target.closest('[data-h]');if(h){S.height=+h.dataset.h;h.parentElement.querySelectorAll('.chip').forEach(b=>b.setAttribute('aria-pressed',b===h));update();return}
  const pp=e.target.closest('[data-p]');if(pp){S.persons=Math.max(0,Math.min(15,(+S.persons||0)+ +pp.dataset.p));$('pOut').textContent=S.persons;update();return}
  const b=e.target.closest('button');if(!b)return;
  if(b.id==='next')go(step+1);if(b.id==='back')go(step-1);if(b.id==='edit')go(0);
  if(b.id==='share')share();
  if(b.id==='toReport'){tab='report';renderPro();$('pro').scrollIntoView()}
});
$('wiz').addEventListener('input',e=>{const t=e.target;
  if(t.id==='areaR'){S.area=+t.value;$('areaN').value=t.value;$('areaOut').textContent=fmt(S.area);t.style.setProperty('--p',rp(S.area)+'%')}
  else if(t.id==='areaN'){if(t.value!==''&&+t.value>0){S.area=+t.value;$('areaR').value=Math.min(400,Math.max(40,S.area));$('areaR').style.setProperty('--p',rp(S.area)+'%');$('areaOut').textContent=fmt(S.area)}}
  else if(t.id==='known')S.known=t.value===''?'':+t.value;
  else if(t.dataset.adv){const v=parseFloat(t.value);if(!isNaN(v))setK(t.dataset.adv,v)}
  update();
});
$('sideSteps').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b&&!b.disabled)go(+b.dataset.go)});

/* ====== GRAF ====== */
function drawChart(){
  const svg=$('chart'),r=lastR;if(!svg||!r)return;const W=svg.clientWidth||520,H=230,pad={l:54,r:14,t:12,b:28};
  const g=1+S.growth/100,N=20;
  const ser=[{c:'var(--red)',s:0,y:r.cur.cost},{c:'var(--blue)',s:r.air.net,y:r.air.cost},{c:'var(--muted)',s:r.gr.net,y:r.gr.cost}].map(x=>{let a=x.s;const pts=[[0,a]];for(let i=1;i<=N;i++){a+=x.y*g**(i-1);pts.push([i,a])}return {...x,pts}});
  const max=Math.max(...ser.flatMap(x=>x.pts.map(p=>p[1])))*1.05||1;
  const X=i=>pad.l+i/N*(W-pad.l-pad.r),Y=v=>H-pad.b-v/max*(H-pad.t-pad.b);
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  svg.innerHTML=[0,.25,.5,.75,1].map(f=>{const v=f*max;return `<line x1="${pad.l}" x2="${W-pad.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${pad.l-8}" y="${Y(v)+4}" text-anchor="end" font-size="11" fill="var(--muted)">${v<1?'0':v>=1e6?dec(v/1e6)+' mil.':fmt(v/1000)+' tis.'}</text>`}).join('')
   +[0,5,10,15,20].map(i=>`<text x="${X(i)}" y="${H-6}" text-anchor="${i===20?'end':i===0?'start':'middle'}" font-size="11" fill="var(--muted)">${i} let</text>`).join('')
   +ser.map(x=>`<polyline fill="none" stroke="${x.c}" stroke-width="2.5" stroke-linejoin="round" points="${x.pts.map(p=>X(p[0]).toFixed(1)+','+Y(p[1]).toFixed(1)).join(' ')}"/>`).join('');
}
const chartObs=new ResizeObserver(drawChart);

/* ====== HERO ====== */
{const r=calc(structuredClone(DEF));$('hSave').textContent=kc(r.air.save);$('hSize').textContent=r.air.size+' kW';$('hPay').textContent=yrs(r.air.pay);
  $('hCur').textContent=kc(r.cur.cost)+'/rok';$('hTc').textContent=kc(r.air.cost)+'/rok';$('hTcBar').style.width=(r.air.cost/r.cur.cost*100).toFixed(0)+'%';$('hRate').textContent=kc(r.air.rate)+' měsíčně'}

/* ====== UPDATE ====== */
function update(){
  lastR=calc(S);store.set('tc.state',S);const r=lastR;
  if(step===6&&$('resCore')){$('resCore').innerHTML=resultsCore();chartObs.disconnect();chartObs.observe($('chart'))}
  $('attach').innerHTML=S.done?`${ic('file-text',18)}<span>Přiložíme váš výpočet: ${fmt(S.area)} m², ztráta ${kw(r.loss)}, TČ ${r.air.size} kW, úspora ${kc(r.air.save)} ročně.</span>`:`${ic('info',18)}<span>Tip: nejdřív si projděte kalkulačku – výpočet k poptávce přiložíme automaticky.</span>`;
  renderPro();
}

/* ====== LICENCE ====== */
const b64u=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')+'==='.slice((s.length+3)%4)),c=>c.charCodeAt(0));
let LIC=null;
async function verify(code){
  try{const m=String(code).trim().match(/^TCP1-([A-Za-z0-9_-]+)\.([A-Za-z0-9_-]+)$/);if(!m)return null;
    const key=await crypto.subtle.importKey('jwk',CONFIG.pubKey,{name:'ECDSA',namedCurve:'P-256'},false,['verify']);
    if(!await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},key,b64u(m[2]),new TextEncoder().encode(m[1])))return null;
    const p=JSON.parse(new TextDecoder().decode(b64u(m[1])));
    if(p.x&&new Date(p.x+'T23:59:59')<new Date())return {...p,expired:true};return p;
  }catch{return null}}
const WX={pro:false,firm:false,member:null,plans:{},purchase:null,ready:false};
const licOk=()=>!!LIC&&!LIC.expired;
const isPro=()=>WX.pro||licOk(),isFirm=()=>WX.firm||(licOk()&&LIC.p==='firma');
function setBadge(){const b=$('plan');b.style.display=isPro()?'inline-block':'none';b.textContent=isFirm()?'PRO Firma':'PRO';$('licLink').textContent=isPro()?'Moje licence':'Mám licenci'}

/* ====== PRO ====== */
const TABS=[{id:'rooms',n:'Ztráty po místnostech',ic:'house'},{id:'sens',n:'Citlivost na ceny',ic:'sliders-horizontal'},{id:'all',n:'Všechny zdroje',ic:'layout-grid'},{id:'projects',n:'Projekty',ic:'folder-open'},{id:'report',n:'Report pro klienta',ic:'file-text'}];
let tab='rooms';
$('tabs').innerHTML=TABS.map(t=>`<button role="tab" type="button" data-t="${t.id}">${ic(t.ic,17)}${t.n}</button>`).join('');
$('tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b){tab=b.dataset.t;renderPro()}});
const UV={pas:{w:.15,o:.8,f:.15,c:.12},new:{w:.25,o:1.1,f:.3,c:.2},zat:{w:.3,o:1.2,f:.45,c:.25},cast:{w:.6,o:1.4,f:.8,c:.35},old:{w:1.2,o:2.5,f:1,c:.8},vold:{w:1.5,o:2.8,f:1.2,c:1}};
function roomCalc(){const reg=REG.find(x=>x.id===S.region)||REG[1],u=UV[S.ins]||UV.cast;
  return S.rooms.map(r=>{const dT=r.t-reg.te,V=r.a*r.h,tr=(Math.max(0,r.w-r.o)*u.w+r.o*u.o+(r.fl?r.a*u.f*.6:0)+(r.cl?r.a*u.c:0))*dT;return {...r,W:tr+.34*.5*V*dT}})}
function renderPro(){
  document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===tab));
  const r=lastR;if(!r)return;let h='';
  if(tab==='rooms'){const rc=roomCalc(),tot=rc.reduce((s,x)=>s+x.W,0);
    h=`<h3>Tepelné ztráty po místnostech</h3><p class="muted small">U-hodnoty konstrukcí se odvozují ze zvoleného zateplení, venkovní teplota z lokality.</p><div class="scroll"><table><thead><tr><th>Místnost</th><th>Plocha m²</th><th>Výška m</th><th>Teplota °C</th><th>Ochlaz. stěny m²</th><th>Okna m²</th><th>Podlaha na terénu</th><th>Strop pod střechou</th><th class="num">Ztráta W</th><th></th></tr></thead><tbody>
    ${rc.map((x,i)=>`<tr data-i="${i}"><td><input data-f="n" value="${esc(x.n)}" style="min-width:9em" aria-label="Název místnosti"></td>${['a','h','t','w','o'].map(f=>`<td><input type="number" step="any" data-f="${f}" value="${x[f]}" style="width:5.5em"></td>`).join('')}<td><input type="checkbox" data-f="fl" ${x.fl?'checked':''} aria-label="Podlaha na terénu"></td><td><input type="checkbox" data-f="cl" ${x.cl?'checked':''} aria-label="Strop pod střechou"></td><td class="num"><b>${fmt(x.W)}</b></td><td><button class="btn ghost sm" type="button" data-del="${i}" aria-label="Smazat místnost">${ic('x',16)}</button></td></tr>`).join('')}
    </tbody></table></div><div class="actions"><button class="btn sec2 sm" type="button" id="addRoom">${ic('plus',16)} Přidat místnost</button><button class="btn sm" type="button" id="useRooms">${S.useRooms?'Počítat podle objemu domu':'Použít součet v kalkulaci'}</button><span style="align-self:center">Součet: <b>${kw(tot/1000)}</b></span></div>`}
  else if(tab==='sens'){const st=[-20,-10,0,10,20,40],cf=r.cur.f;
    h=`<h3>Citlivost návratnosti na ceny energií</h3><p class="muted small">Řádky: změna ceny elektřiny. Sloupce: změna ceny paliva „${esc(FUEL[cf].n)}“. Zelená do 8 let, žlutá do 15 let.</p><div class="scroll"><table><thead><tr><th>Elektřina</th>${st.map(s=>`<th class="num">${s>0?'+':''}${s} %</th>`).join('')}</tr></thead><tbody>
    ${st.map(e=>`<tr><th>${e>0?'+':''}${e} %</th>${st.map(f=>{const s2=structuredClone(S);s2.price.tc*=1+e/100;s2.price[cf]=S.price[cf]*(1+f/100);if(cf==='el')s2.price.el=S.price.el*(1+e/100);s2.known='';const p=calc(s2).air.pay;return `<td class="num" style="background:${p<=8?'var(--green-soft)':p<=15?'color-mix(in srgb,#f4c20d 18%,transparent)':'color-mix(in srgb,var(--red) 10%,transparent)'}">${yrs(p)}</td>`}).join('')}</tr>`).join('')}</tbody></table></div>`}
  else if(tab==='all'){const g=1+S.growth/100,sum=c=>{let s=0;for(let i=0;i<20;i++)s+=c*g**i;return s};
    const L=[...r.all.map(x=>({n:x.n,c:x.cost,co2:x.co2t,inv:0})),{n:'TČ vzduch–voda '+r.air.size+' kW',c:r.air.cost,co2:r.air.co2t,inv:r.air.net},{n:'TČ země–voda '+r.gr.size+' kW',c:r.gr.cost,co2:r.gr.co2t,inv:r.gr.net}].map(x=>({...x,t:x.inv+sum(x.c)})).sort((a,b)=>a.t-b.t);
    h=`<h3>Srovnání 9 zdrojů tepla</h3><p class="muted small">Seřazeno podle celkových nákladů za 20 let. U stávajících zdrojů není započtena výměna kotle.</p><div class="scroll"><table class="stack"><thead><tr><th>Zdroj tepla</th><th class="num">Ročně</th><th class="num">t CO₂/rok</th><th class="num">Investice</th><th class="num">Za 20 let</th></tr></thead><tbody>${L.map(x=>`<tr><td>${esc(x.n)}</td><td class="num">${kc(x.c)}</td><td class="num">${dec(x.co2)}</td><td class="num">${x.inv?kc(x.inv):'stávající'}</td><td class="num"><b>${kc(x.t)}</b></td></tr>`).join('')}</tbody></table></div>`}
  else if(tab==='projects'){const P=store.get('tc.projects',[]);
    h=`<h3>Uložené projekty</h3><form id="projF" class="actions" style="margin:0 0 16px"><input id="projN" placeholder="Název projektu, např. RD Novákovi, Kolín" style="flex:1 1 260px" aria-label="Název projektu"><button class="btn">Uložit aktuální výpočet</button></form>
    ${P.length?`<div class="scroll"><table class="stack"><thead><tr><th>Projekt</th><th>Uloženo</th><th class="num">Ztráta</th><th class="num">Úspora/rok</th><th></th></tr></thead><tbody>${P.map((p,i)=>`<tr><td><b>${esc(p.name)}</b></td><td>${esc(p.date)}</td><td class="num">${esc(p.loss)} kW</td><td class="num">${esc(p.save)}</td><td><button class="btn sec2 sm" type="button" data-load="${i}">Otevřít</button> <button class="btn ghost sm" type="button" data-pdel="${i}" aria-label="Smazat projekt">${ic('x',16)}</button></td></tr>`).join('')}</tbody></table></div>`:'<p class="muted">Zatím žádné uložené projekty.</p>'}
    <div class="actions"><button class="btn sec2 sm" type="button" id="expP">${ic('copy',16)} Kopírovat zálohu</button><button class="btn ghost sm" type="button" id="impP">Vložit zálohu</button></div>`}
  else{const b=S.brand,firm=isFirm(),today=new Date().toLocaleDateString('cs-CZ');
    h=`${firm?`<div class="fgrid" style="margin-bottom:18px"><label class="f"><span>Vaše firma</span><input id="bName" value="${esc(b.name)}"></label><label class="f"><span>Kontakt</span><input id="bContact" value="${esc(b.contact)}"></label><label class="f full"><span>Cenová nabídka / poznámka pro klienta</span><textarea id="bOffer" rows="2">${esc(b.offer)}</textarea></label></div>`:'<p class="small muted">Vlastní firmu a cenovou nabídku na reportu nastavíte s licencí PRO Firma.</p>'}
    <div class="report" id="rep"><div class="rh"><div><h2 style="margin:0">Posouzení tepelného čerpadla</h2><div style="color:#555">${today}</div></div><div style="text-align:right;font-weight:700">${firm&&b.name?esc(b.name)+(b.contact?'<br><span style="font-weight:500;color:#555">'+esc(b.contact)+'</span>':''):'TČ Kompas<br><span style="font-weight:500;color:#555">INNTEO Sulas s.r.o.</span>'}</div></div>
    <table><tbody>
    <tr><th>Objekt</th><td>${fmt(S.area)} m², ${esc(r.ins.n.toLowerCase())}, ${esc(r.reg.n.toLowerCase())}</td></tr>
    <tr><th>Tepelná ztráta</th><td>${kw(r.loss)} při ${r.reg.te} °C${S.useRooms?' (výpočet po místnostech)':''}</td></tr>
    <tr><th>Potřeba tepla</th><td>${fmt(r.Qh)} kWh vytápění + ${fmt(r.Qw)} kWh teplá voda</td></tr>
    <tr><th>Současné topení</th><td>${esc(r.cur.n)} – ${kc(r.cur.cost)} ročně</td></tr>
    <tr><th>Návrh</th><td>TČ vzduch–voda ${r.air.size} kW, ${esc(r.em.n.toLowerCase())}, SCOP ${dec(r.air.scop)}</td></tr>
    <tr><th>Provoz s TČ</th><td>${kc(r.air.cost)} ročně, úspora <b>${kc(r.air.save)}</b></td></tr>
    <tr><th>Investice</th><td>${kc(r.air.inv)}${S.support==='light'?' − dotace '+kc(r.air.sub)+' = '+kc(r.air.net):''}${S.support==='loan'?' · bezúročný úvěr '+kc(r.air.loan)+', splátka '+kc(r.air.rate)+'/měs.':''}</td></tr>
    <tr><th>Návratnost</th><td><b>${yrs(r.air.pay)}</b></td></tr>
    <tr><th>Alternativa</th><td>TČ země–voda ${r.gr.size} kW: ${kc(r.gr.cost)} ročně, investice ${kc(r.gr.net)}, návratnost ${yrs(r.gr.pay)}</td></tr>
    <tr><th>Emise CO₂</th><td>úspora ${dec(r.air.co2save)} t ročně</td></tr>
    ${firm&&b.offer?`<tr><th>Nabídka</th><td>${esc(b.offer).replace(/\n/g,'<br>')}</td></tr>`:''}
    </tbody></table><p style="font-size:12px;color:#666;margin:14px 0 0">Orientační výpočet, nenahrazuje projekt ani výpočet podle ČSN EN 12831.</p></div>
    <div class="actions"><button class="btn" type="button" id="printRep">${ic('printer',18)} Tisk / uložit jako PDF</button><button class="btn sec2" type="button" id="copyRep">${ic('copy',18)} Kopírovat text</button></div>`}
  const active=document.activeElement,keep=active&&$('proWrap').contains(active)&&active.id;
  $('proWrap').innerHTML=isPro()?h:`<div class="locked"><div class="inner" aria-hidden="true" inert>${h}</div><div class="lockmsg"><div><div class="ico">${ic('lock',24)}</div><h3>Odemkněte PRO</h3><p class="muted">${esc(TABS.find(t=>t.id===tab).n)} a další nástroje jsou součástí PRO. Od ${CONFIG.prices?.home||199} Kč jednorázově.</p><div class="actions" style="justify-content:center"><a class="btn" href="#cenik">Zobrazit ceník</a><button class="btn sec2" type="button" data-key>Mám klíč</button></div></div></div></div>`;
  if(keep&&$(keep))$(keep).focus();
}
$('proWrap').addEventListener('input',e=>{const t=e.target,tr=t.closest('tr[data-i]');
  if(tr&&t.dataset.f){const R=S.rooms[+tr.dataset.i];R[t.dataset.f]=t.type==='checkbox'?(t.checked?1:0):t.type==='number'?+t.value:t.value;
    if(S.useRooms)S.roomLoss=roomCalc().reduce((s,x)=>s+x.W,0)/1000;store.set('tc.state',S);
    if(t.type==='checkbox')update();else tr.querySelector('td.num b').textContent=fmt(roomCalc()[+tr.dataset.i].W)}
  if(t.id==='bName')S.brand.name=t.value;if(t.id==='bContact')S.brand.contact=t.value;if(t.id==='bOffer')S.brand.offer=t.value;
  if(['bName','bContact','bOffer'].includes(t.id))store.set('tc.state',S)});
$('proWrap').addEventListener('change',e=>{if(['bName','bContact','bOffer'].includes(e.target.id))renderPro();else if(e.target.closest('tr[data-i]')&&e.target.type!=='checkbox')update()});
$('proWrap').addEventListener('submit',e=>{e.preventDefault();if(e.target.id!=='projF')return;
  const P=store.get('tc.projects',[]),name=$('projN').value.trim()||('Projekt '+(P.length+1));
  if(!isFirm()&&P.length>=3){toast('PRO Domácnost ukládá 3 projekty. Neomezeně s PRO Firma.');return}
  P.unshift({name,date:new Date().toLocaleString('cs-CZ'),loss:dec(Math.round(lastR.loss*10)/10),save:kc(lastR.air.save),s:structuredClone(S)});store.set('tc.projects',P);toast('Projekt uložen');renderPro()});
$('proWrap').addEventListener('click',e=>{const t=e.target.closest('button,a');if(!t)return;
  if(t.hasAttribute('data-key'))return keyDialog();
  if(t.id==='addRoom'){S.rooms.push({n:'Místnost',a:12,h:S.height||2.6,t:20,w:10,o:2,fl:0,cl:0});update()}
  if(t.dataset.del){S.rooms.splice(+t.dataset.del,1);update()}
  if(t.id==='useRooms'){S.useRooms=!S.useRooms;S.roomLoss=roomCalc().reduce((s,x)=>s+x.W,0)/1000;update();toast(S.useRooms?'Kalkulace počítá se ztrátou po místnostech':'Kalkulace počítá podle objemu domu')}
  if(t.dataset.load){const p=store.get('tc.projects',[])[+t.dataset.load];if(p){S=Object.assign(structuredClone(DEF),p.s);S.done=true;step=6;update();renderWizard(false);toast('Načteno: '+p.name);$('kalkulacka').scrollIntoView()}}
  if(t.dataset.pdel){const P=store.get('tc.projects',[]);P.splice(+t.dataset.pdel,1);store.set('tc.projects',P);renderPro()}
  if(t.id==='expP')copy(JSON.stringify(store.get('tc.projects',[])),'Záloha projektů zkopírována');
  if(t.id==='impP')dialog(`<h3>Vložit zálohu projektů</h3><textarea id="impT" rows="6" placeholder="Sem vložte zkopírovanou zálohu"></textarea><div class="actions"><button class="btn" type="button" id="impGo">Vložit</button><button class="btn ghost" type="button" data-close>Zavřít</button></div>`);
  if(t.id==='printRep'){try{window.print()}catch{toast('Tisk zde není dostupný – použijte Kopírovat text')}}
  if(t.id==='copyRep')copy($('rep').innerText,'Report zkopírován');
});
async function copy(text,msg){try{await navigator.clipboard.writeText(text);toast(msg)}catch{dialog(`<h3>Zkopírujte ručně</h3><textarea rows="6" readonly>${esc(text)}</textarea><div class="actions"><button class="btn ghost" type="button" data-close>Zavřít</button></div>`)}}

/* ====== DIALOGY ====== */
function dialog(html){$('dlgIn').innerHTML=`<button class="btn ghost sm dx" type="button" data-close aria-label="Zavřít">${ic('x',18)}</button>`+html;const d=$('dlg');if(!d.open){try{d.showModal()}catch{d.setAttribute('open','')}}}
$('dlg').addEventListener('click',async e=>{const t=e.target.closest('button,a');
  if(e.target===$('dlg')||t?.hasAttribute('data-close')){$('dlg').close();return}
  if(!t)return;
  if(t.id==='impGo'){try{const arr=JSON.parse($('impT').value);if(!Array.isArray(arr))throw 0;store.set('tc.projects',[...arr,...store.get('tc.projects',[])]);$('dlg').close();renderPro();toast('Projekty vloženy')}catch{toast('Záloha není platná')}}
  if(t.id==='keyGo'){const p=await verify($('keyIn').value);
    if(!p){$('keyMsg').textContent='Klíč není platný. Zkontrolujte, že jste zkopírovali celý text.';return}
    if(p.expired){$('keyMsg').textContent='Platnost licence skončila '+new Date(p.x).toLocaleDateString('cs-CZ')+'. Prodlužte ji v ceníku.';return}
    store.set('tc.lic',$('keyIn').value.trim());LIC=p;setBadge();renderPro();renderPlans();$('dlg').close();toast('PRO odemčeno – děkujeme!')}
  if(t.id==='wxOut'){$('dlg').close();WX.logout&&WX.logout('/kalkulacka.html').catch(()=>{});return}
  if(t.id==='keyOut'){store.set('tc.lic','');LIC=null;setBadge();renderPro();renderPlans();$('dlg').close()}
});
function keyDialog(){const m=WX.member;dialog(WX.pro?`<h3>Váš tarif</h3><p><b>${WX.firm?'PRO Firma':'PRO Domácnost'}</b> je aktivní na účtu ${esc(m?.member?.loginEmail||m?.member?.displayName||'')}.</p><p class="muted small">Tarif spravujete po přihlášení na webu INNTEO. Předplatné PRO Firma zrušíte kdykoli.</p><div class="actions"><button class="btn" type="button" data-close>Hotovo</button><button class="btn ghost" type="button" id="wxOut">Odhlásit se</button></div>`
  :licOk()?`<h3>Vaše licence</h3><p><b>${LIC.p==='firma'?'PRO Firma':'PRO Domácnost'}</b> · ${esc(LIC.n)}<br><span class="muted">${LIC.x?'Platí do '+new Date(LIC.x).toLocaleDateString('cs-CZ'):'Bez časového omezení'}</span></p><div class="actions"><button class="btn" type="button" data-close>Hotovo</button><button class="btn ghost" type="button" id="keyOut">Odebrat z tohoto zařízení</button></div>`
  :`<h3>Aktivovat licenci</h3><p class="muted small">Zaplatili jste PRO přes web? Stačí se <a href="/prihlaseni.html?returnTo=%2Fkalkulacka.html">přihlásit</a>, odemkne se samo. Licenční klíč z e-mailu (po platbě na fakturu) vložte sem:</p><textarea id="keyIn" rows="4" spellcheck="false" placeholder="TCP1-…" aria-label="Licenční klíč"></textarea><p class="small bad" id="keyMsg" style="margin:8px 0 0" role="alert"></p><div class="actions"><button class="btn" type="button" id="keyGo">Aktivovat</button><button class="btn ghost" type="button" data-close>Zrušit</button></div>`)}
$('licLink').addEventListener('click',keyDialog);$('licLink2').addEventListener('click',keyDialog);
$('plan').addEventListener('click',keyDialog);$('plan').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();keyDialog()}});

/* ====== CENÍK ====== */
let billing='y';const PR=CONFIG.prices||{home:199,firmM:490,firmY:4900};
function renderPlans(){
  document.querySelectorAll('.billing button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.b===billing));
  const P=[
    {id:'free',n:'Zdarma',d:'Pro rychlé rozhodnutí, jestli se čerpadlo vyplatí.',price:0,per:'navždy',f:['Výkon čerpadla a tepelná ztráta','Roční úspora a návratnost','Bezúročný úvěr a dotace NZÚ','Graf nákladů na 20 let','Nezávazná poptávka']},
    {id:'home',n:'PRO Domácnost',d:'Pro majitele domů, kteří chtějí mít jistotu.',price:PR.home,wp:'home',per:'jednorázově, bez předplatného',star:1,f:['Vše ze Zdarma','Ztráty po jednotlivých místnostech','Citlivost na ceny energií','Srovnání 9 zdrojů tepla včetně CO₂','Report k tisku a do PDF','3 uložené projekty']},
    {id:'firm',n:'PRO Firma',d:'Pro montážníky, projektanty a prodejce TČ.',price:billing==='y'?PR.firmY:PR.firmM,wp:billing==='y'?'firmY':'firmM',per:billing==='y'?'ročně, dva měsíce zdarma':'měsíčně, zrušíte kdykoli',f:['Vše z PRO Domácnost','Report s vaší firmou a nabídkou','Neomezeně projektů klientů','Záloha a přenos projektů','Doklad o platbě pro firmu']}];
  $('plans').innerHTML=P.map(p=>{const active=p.id==='free'?false:(isFirm()||(isPro()&&p.id==='home'));
    return `<div class="plan ${p.star?'star':''}">${p.star?'<span class="tag">Doporučujeme</span>':''}<h3 style="margin:0">${p.n}</h3><p class="pd">${p.d}</p><div class="price">${p.wp&&WX.plans[CONFIG.wixPlans[p.wp]]?esc(WX.plans[CONFIG.wixPlans[p.wp]].price):fmt(p.price)+' <small>Kč</small>'}</div><div class="per">${p.per}</div>
    ${p.id==='free'?`<a class="btn sec2 wide" href="#kalkulacka">Spustit kalkulačku</a>`:active?`<button class="btn sec2 wide" type="button" disabled>${ic('check',18)} Aktivní</button>`:`<button class="btn ${p.star?'':'sec2'} wide" type="button" data-buy="${p.id}" ${WX.purchase&&WX.purchase.getState().purchasingId?'disabled':''}>${WX.purchase&&WX.purchase.getState().purchasingId===CONFIG.wixPlans[p.wp]?'Přesměrovávám na platbu…':'Koupit '+p.n}</button>`}
    <ul>${p.f.map(x=>`<li>${ic('check',18)}<span>${x}</span></li>`).join('')}</ul></div>`}).join('');
}
document.querySelector('.billing').addEventListener('click',e=>{const b=e.target.closest('[data-b]');if(b){billing=b.dataset.b;renderPlans()}});
$('plans').addEventListener('click',e=>{const b=e.target.closest('[data-buy]');if(!b)return;const id=b.dataset.buy,L=CONFIG.payLinks||{};
  if(WX.purchase){const pid=CONFIG.wixPlans[id==='home'?'home':billing==='y'?'firmY':'firmM'];WX.purchase.purchase(pid,{thankYouPageUrl:location.origin+'/kalkulacka.html',postFlowUrl:location.origin+'/kalkulacka.html#cenik'}).catch(()=>toast(WX.purchase.getState().error||'Platbu se nepodařilo zahájit. Zkuste to prosím znovu.'));return}
  const link=id==='home'?L.home:billing==='y'?L.firmY:L.firmM,name=id==='home'?'PRO Domácnost':'PRO Firma',price=id==='home'?fmt(PR.home)+' Kč jednorázově':billing==='y'?fmt(PR.firmY)+' Kč ročně':fmt(PR.firmM)+' Kč měsíčně';
  const subj=encodeURIComponent('Objednávka '+name+' – TČ Kompas'),bod=encodeURIComponent(`Dobrý den,\nobjednávám ${name} (${price}).\n\nJméno / firma:\nIČO (pro fakturu):\nE-mail pro licenční klíč:\n`);
  dialog(`<h3>${name}</h3><div class="bigv">${price}</div>
   ${link?`<p class="muted">Zaplatíte kartou na zabezpečené platební bráně. Licenční klíč vám pošleme e-mailem.</p><div class="actions"><a class="btn" href="${esc(link)}" target="_blank" rel="noopener">${ic('shield-check',18)} Zaplatit kartou</a></div><p class="small muted" style="margin-top:14px">Raději na fakturu? Napište na ${esc(CONFIG.email)}.</p>`
   :`<p class="muted">Pošlete objednávku e-mailem. Obratem vám přijde faktura (převod nebo QR platba) a po úhradě licenční klíč.</p><div class="actions"><a class="btn" href="mailto:${esc(CONFIG.email)}?subject=${subj}&body=${bod}">${ic('mail',18)} Objednat e-mailem</a></div><p class="small muted" style="margin-top:14px">Nebo napište na <b>${esc(CONFIG.email)}</b> s předmětem „Objednávka ${name}“. Objednávkou souhlasíte s <a href="/obchodni-podminky.html">obchodními podmínkami</a>.</p>`}`)});

/* ====== POPTÁVKA (Wix Forms) ====== */
async function sendWixLead(d){
  const fs=await import('/js/wix/form-store.js'),F=CONFIG.wixForm,T=F.fields;
  const st=fs.createFormStore({formId:F.id});st.start();
  const form=await new Promise(res=>{const n=st.getState();if(n.form||n.errors[fs.FORM_ERROR])return res(n.form);const off=st.subscribe(x=>{if(x.form||x.errors[fs.FORM_ERROR]){off();res(x.form)}})});
  if(!form)return false;
  const v={[T.name]:d.jmeno||'',[T.email]:d.email||'',[T.phone]:d.telefon||'',[T.company]:'',[T.service]:'Tepelné čerpadlo',[T.object]:'Rodinný dům',[T.location]:d.obec||'',[T.message]:d.zprava||'',[T.consent]:true};
  if(S.done&&+S.area>0)v[T.area]=+S.area;
  st.reset();st.setValues(p=>({...p,...v}));
  const out=await st.submit();return out!==false;
}
$('lead').addEventListener('submit',async e=>{e.preventDefault();const f=e.target;
  if(!$('lName').value.trim()||!/^\S+@\S+\.\S+$/.test($('lMail').value)||!$('lGdpr').checked){$('leadMsg').innerHTML='<span class="bad">Vyplňte prosím jméno, platný e-mail a potvrďte souhlas se zpracováním údajů.</span>';return}
  const r=lastR,btn=f.querySelector('button[type=submit]');btn.disabled=true;btn.textContent='Odesílám…';$('leadMsg').textContent='';
  const sum=S.done?`${fmt(S.area)} m², ${r.ins.n}, ${r.reg.n}; topení: ${r.cur.n} (${kc(r.cur.cost)}/rok); ztráta ${kw(r.loss)}; návrh TČ vzduch–voda ${r.air.size} kW; úspora ${kc(r.air.save)}/rok; návratnost ${yrs(r.air.pay)}; soustava ${r.em.n}; osob ${S.persons}; podpora ${SUP.find(x=>x.id===S.support).n}.`:'Kalkulačku nevyplnil.';
  const data={_subject:'Poptávka TČ z kalkulačky – '+$('lName').value,_template:'table',_captcha:'false',jmeno:$('lName').value,telefon:$('lPhone').value,email:$('lMail').value,obec:$('lCity').value,poznamka:$('lNote').value,vypocet:sum};
  let sent=false;
  try{sent=await sendWixLead({jmeno:data.jmeno,email:data.email,telefon:data.telefon,obec:data.obec,zprava:'Kalkulačka TČ Kompas: '+sum+(data.poznamka?'\nPoznámka: '+data.poznamka:'')})}catch{}
  btn.disabled=false;btn.innerHTML='Odeslat poptávku '+ic('arrow-right',18);
  if(sent){f.querySelector('.fgrid').style.display='none';$('leadMsg').innerHTML=`<div class="ok-msg">${ic('check',20)}<span>Děkujeme, poptávka je odeslaná. Ozveme se vám do 2 pracovních dnů.</span></div>`;return}
  const mail=`mailto:${CONFIG.email}?subject=${encodeURIComponent('Poptávka tepelného čerpadla')}&body=${encodeURIComponent(Object.entries(data).filter(([k])=>k[0]!=='_').map(([k,v])=>k+': '+v).join('\n'))}`;
  $('leadMsg').innerHTML=`Poptávku se nepodařilo odeslat automaticky. <a href="${mail}"><b>Odešlete ji prosím e-mailem</b></a> (otevře se předvyplněná zpráva), nebo napište na ${esc(CONFIG.email)}.`;
});

/* ====== SDÍLENÍ ====== */
const SK='area,height,ins,region,src,persons,known,emitter,support'.split(',');
function share(){const q=new URLSearchParams();SK.forEach(k=>{if(S[k]!==''&&S[k]!=null)q.set(k,S[k])});copy((CONFIG.site||location.href.split(/[?#]/)[0])+'?'+q+'#kalkulacka','Odkaz na výsledek zkopírován')}
try{const q=new URLSearchParams(location.search);if(q.has('area')){SK.forEach(k=>{if(q.has(k)){const v=q.get(k);S[k]=/^-?[\d.]+$/.test(v)?+v:v}});
  for(const [k,arr] of [['ins',INS],['region',REG],['src',SRC],['emitter',EMIT],['support',SUP]])if(!arr.some(x=>x.id===S[k]))S[k]=DEF[k];S.done=true;step=6}}catch{}

/* ====== OSTATNÍ ====== */
const FAQ=[...document.querySelectorAll('#faqList details')].map(d=>({'@type':'Question',name:d.querySelector('summary').textContent,acceptedAnswer:{'@type':'Answer',text:d.querySelector('p').textContent}}));
const ld=document.createElement('script');ld.type='application/ld+json';ld.textContent=JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:FAQ});document.head.append(ld);
$('burger').addEventListener('click',()=>{const o=$('menu').classList.toggle('open');$('burger').setAttribute('aria-expanded',o)});
$('menu').addEventListener('click',e=>{if(e.target.closest('a')){$('menu').classList.remove('open');$('burger').setAttribute('aria-expanded','false')}});
$('company').innerHTML=[CONFIG.company,CONFIG.ico&&'IČO: '+CONFIG.ico,CONFIG.address].filter(Boolean).map(x=>`<li>${esc(x)}</li>`).join('')+`<li><a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a></li>`+(CONFIG.phone?`<li><a href="tel:${esc(CONFIG.phone.replace(/\s/g,''))}">${esc(CONFIG.phone)}</a></li>`:'');
$('mailBtn').href='mailto:'+CONFIG.email;$('mailTxt').textContent=CONFIG.email;
$('copy').textContent=`© ${new Date().getFullYear()} ${CONFIG.company||''} · TČ Kompas`;

/* ====== WIX: účet a tarify ====== */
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

/* ====== START ====== */
update();renderWizard(false);renderPlans();initWix();
(async()=>{const k=store.get('tc.lic','');if(k){LIC=await verify(k);setBadge();renderPro();renderPlans()}})();
}
