// Kontrola před vydáním: syntaxe JS, data, manifest, offline cache a shoda verzí.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const www = path.join(root, 'www');
let errors = 0;
const fail = m => { console.error('✗ ' + m); errors++; };
const ok = m => console.log('✓ ' + m);

const html = fs.readFileSync(path.join(www, 'index.html'), 'utf8');
[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].forEach((m, i) => {
  try { new Function(m[1]); ok(`index.html script #${i + 1} – syntaxe OK`); } catch (e) { fail(`index.html script #${i + 1}: ${e.message}`); }
});

const ctx = {}; vm.createContext(ctx);
try {
  vm.runInContext(fs.readFileSync(path.join(www, 'data.js'), 'utf8') + ';this.T=TRADES;this.P=PHRASES;this.S=SCENES', ctx);
  for (const [k, t] of Object.entries(ctx.T)) {
    const bad = t.w.filter(w => !w[0] || !w[1]);
    if (bad.length) fail(`data.js: ${k} má ${bad.length} neúplných slov`);
    if (t.w.length < 150) fail(`data.js: ${k} má jen ${t.w.length} slov (minimum 150)`);
  }
  for (const s of ctx.S) for (const st of s.steps) if (!st.o.some(o => o[1])) fail(`data.js: situace ${s.id} má krok bez správné odpovědi`);
  ok(`data.js – ${Object.values(ctx.T).reduce((a, t) => a + t.w.length, 0)} slov, ${Object.values(ctx.P).reduce((a, c) => a + c.p.length, 0)} frází, ${ctx.S.length} situací`);
} catch (e) { fail('data.js: ' + e.message); }

const manifest = JSON.parse(fs.readFileSync(path.join(www, 'manifest.json'), 'utf8'));
for (const icon of manifest.icons) if (!fs.existsSync(path.join(www, icon.src))) fail(`manifest: chybí ikona ${icon.src}`);
ok('manifest.json – ikony existují');

const sw = fs.readFileSync(path.join(www, 'sw.js'), 'utf8');
const assets = JSON.parse(sw.match(/const ASSETS = (\[[\s\S]*?\]);/)[1].replace(/'/g, '"'));
for (const a of assets) { const p = a === './' ? 'index.html' : a.replace('./', ''); if (!fs.existsSync(path.join(www, p))) fail(`sw.js: chybí soubor ${a}`); }
ok('sw.js – cachované soubory existují');

const appVer = html.match(/const APP_VERSION="([^"]+)"/)?.[1];
const swVer = sw.match(/VERSION = 'nemcina-v([^']+)'/)?.[1];
const pkgVer = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).version;
if (appVer !== swVer || appVer !== pkgVer) fail(`nesouhlasí verze: app ${appVer}, sw ${swVer}, package ${pkgVer}`);
else ok(`verze ${appVer} souhlasí`);

process.exit(errors ? 1 : 0);
