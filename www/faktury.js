// ════════════════════════════════════════════════════════════
// INNTEO Sulas – FAKTURACE z výkazu hodin
// Výkaz (Excel/CSV) → součet hodin × hodinová sazba firmy → faktura v PDF.
// Na faktuře se NIKDY neuvádějí hodiny, jen popis práce a celková částka.
// Knihovny (SheetJS, pdfmake) se načítají až při použití – aplikace startuje rychle.
// ════════════════════════════════════════════════════════════

const INV_WORK = {
  klima: "Za montáž klima potrubí",
  voda: "Za montáž instalatérského potrubí",
};
const INV_VAT = {
  pdp: "Přenesená daňová povinnost (§ 92e) – daň odvede zákazník",
  dph: "Faktura s DPH 21 %",
};
const INV_VAT_RATE = 21;

const INV_SUPPLIER_DEFAULT = {
  name: "INNTEO Sulas s.r.o.", street: "", city: "", ico: "", dic: "", register: "",
  account: "", bank: "", iban: "", vatPayer: true, issuer: "", phone: "", email: "", web: "",
  roundTotal: true,
};

function invInit() {
  if (state.inv) return;
  state.invSupplier = Object.assign({}, INV_SUPPLIER_DEFAULT, load("innteo_inv_supplier", {}));
  state.inv = {
    view: "new", clientId: (state.invClients[0] || {}).id || "", workType: "", fileName: "",
    sheets: null, sheet: "", parsed: null, firmaFilter: "", excluded: {}, manualHours: "",
    number: "", issue: today(), duzp: today(), due: "", note: "", form: null,
  };
}
function invSaveClients() { store("innteo_inv_clients", state.invClients); }
function invSaveInvoices() { store("innteo_invoices", state.invoices); }
function invSaveSupplier() { store("innteo_inv_supplier", state.invSupplier); }

// ── Pomocné funkce ─────────────────────────────────────────
function invNorm(s) { return String(s == null ? "" : s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim(); }
function invRound2(n) { return Math.round((n + Number.EPSILON) * 100) / 100; }
// Formát částky „45 000,00 Kč“ (nezlomitelná mezera – font v PDF ji umí)
function invMoney(n, cur) {
  const neg = n < 0; const s = Math.abs(n).toFixed(2).split(".");
  const int = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return (neg ? "-" : "") + int + "," + s[1] + (cur === false ? "" : " Kč");
}
function invNum(n, d) { return (Math.round(n * 100) / 100).toFixed(d == null ? 2 : d).replace(".", ","); }
function invDate(iso) { if (!iso) return ""; const p = iso.split("-"); return +p[2] + ". " + +p[1] + ". " + p[0]; }
function invAddDays(iso, days) { const d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() + (parseInt(days, 10) || 0)); return d.toISOString().split("T")[0]; }
function invId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
function invClient() { return state.invClients.find(c => c.id === state.inv.clientId) || null; }

// Číslo faktury: RRRRNNN (2026001, 2026002…), variabilní symbol = číslo faktury
function invNextNumber(issue) {
  const y = (issue || today()).slice(0, 4);
  let max = 0;
  state.invoices.forEach(i => { if (String(i.number).startsWith(y)) max = Math.max(max, parseInt(String(i.number).slice(4), 10) || 0); });
  return y + String(max + 1).padStart(3, "0");
}

// České číslo účtu (předčíslí-číslo/kód banky) → IBAN
function invIban(account) {
  const m = String(account || "").replace(/\s/g, "").match(/^(?:(\d{1,6})-)?(\d{2,10})\/(\d{4})$/);
  if (!m) return "";
  const bban = m[3] + (m[1] || "").padStart(6, "0") + m[2].padStart(10, "0");
  const numeric = bban + "123500"; // C=12, Z=35, 00
  let rem = 0; for (const ch of numeric) rem = (rem * 10 + +ch) % 97;
  return "CZ" + String(98 - rem).padStart(2, "0") + bban;
}
function invIbanOf(sup) { return (sup.iban || "").replace(/\s/g, "").toUpperCase() || invIban(sup.account); }
function invIbanPretty(iban) { return iban.replace(/(.{4})/g, "$1 ").trim(); }

// ── Načtení knihoven ───────────────────────────────────────
const invLibs = {};
function invScript(src) {
  if (!invLibs[src]) invLibs[src] = new Promise((res, rej) => {
    const s = document.createElement("script"); s.src = src; s.onload = res;
    s.onerror = () => { delete invLibs[src]; rej(new Error("Nepodařilo se načíst " + src)); };
    document.head.append(s);
  });
  return invLibs[src];
}
function invLoadXlsx() { return invScript("lib/xlsx.full.min.js"); }
function invLoadPdf() { return invScript("lib/pdfmake.min.js").then(() => invScript("lib/vfs_fonts.js")); }

// ── Čtení výkazu hodin ─────────────────────────────────────
// Hodiny: „8“, „8,5“, „8.5“, „8:30“, „8 h“, buňka Excelu ve formátu času
function invParseHours(raw, txt) {
  if (typeof raw === "number") return /:/.test(txt) ? raw * 24 : raw;
  const s = String(raw == null ? "" : raw).trim().toLowerCase().replace(/\s*(hod(in|iny)?|h)\.?$/, "").trim();
  if (!s) return NaN;
  let m = s.match(/^(\d{1,3}):(\d{2})(?::\d{2})?$/);
  if (m) return +m[1] + +m[2] / 60;
  m = s.replace(/\s/g, "").replace(",", ".").match(/^-?\d+(\.\d+)?$/);
  return m ? parseFloat(m[0]) : NaN;
}
// Čas příchodu/odchodu → minuty od půlnoci („7:00“, „7.30“, Excel čas)
function invParseTime(raw) {
  if (typeof raw === "number") return raw < 1 ? Math.round(raw * 1440) : (raw <= 24 ? raw * 60 : NaN);
  const s = String(raw == null ? "" : raw).trim();
  const m = s.match(/^(\d{1,2})[:.](\d{2})/);
  if (m) return +m[1] * 60 + +m[2];
  if (/^\d{1,2}$/.test(s)) return +s * 60;
  return NaN;
}
// Pauza: „0:30“ = 30 min, „30“ = 30 min, „0,5“ = 0,5 h
function invParsePause(raw, txt) {
  if (raw === "" || raw == null) return 0;
  if (typeof raw === "number") return /:/.test(txt) ? raw * 1440 : (raw >= 5 ? raw : raw * 60);
  const s = String(raw).trim();
  const m = s.match(/^(\d{1,2}):(\d{2})/);
  if (m) return +m[1] * 60 + +m[2];
  const n = parseFloat(s.replace(",", ".").replace(/[^\d.]/g, ""));
  if (isNaN(n)) return 0;
  return n >= 5 ? n : n * 60;
}
function invFmtDate(raw, txt) {
  if (typeof raw === "number" && raw > 30000 && raw < 80000) {
    const d = new Date(Math.round((raw - 25569) * 864e5));
    return d.getUTCDate() + ". " + (d.getUTCMonth() + 1) + ". " + d.getUTCFullYear();
  }
  return String(txt || raw || "");
}

const INV_COLS = {
  hours: /^(pocet )?(hod|hodin|hodiny|hours?|h|odpracovano|odprac\.?( hod.*)?|celkem hod.*|cas celkem|doba( prace)?|mnozstvi)$|hodin|hod\.|\(h\)|\[h\]/,
  start: /^(od|zacatek|prichod|start|cas od|nastup)$/,
  end: /^(do|konec|odchod|end|cas do|ukonceni)$/,
  pause: /pauz|prestav|obed/,
  date: /datum|^den$|^date$/,
  firma: /firma|zakaznik|odberatel|klient|stavba|zakazka|akce|objednatel/,
  desc: /popis|cinnost|prace|poznamka|text|pracovnik|jmeno/,
};
const INV_TOTAL_ROW = /^(celkem|soucet|suma|total|mezisoucet)\b/;

function invParseSheet(raw, txt) {
  const res = { rows: [], foundTotal: null, cols: null, warnings: [] };
  let hdr = -1, cols = null;
  for (let r = 0; r < Math.min(raw.length, 40); r++) {
    const c = { hours: -1, start: -1, end: -1, pause: -1, date: -1, firma: -1, desc: -1 };
    (txt[r] || []).forEach((cell, i) => {
      const n = invNorm(cell); if (!n || n.length > 40) return;
      for (const k of ["date", "pause", "start", "end", "hours", "firma", "desc"]) {
        if (c[k] === -1 && INV_COLS[k].test(n)) { c[k] = i; break; }
      }
    });
    if (c.hours !== -1 || (c.start !== -1 && c.end !== -1)) { hdr = r; cols = c; break; }
  }
  if (hdr === -1) {
    res.warnings.push("Ve výkazu jsem nenašel sloupec s hodinami (např. „Hodiny“, „Počet hodin“) ani sloupce „Od“ a „Do“. Zadejte hodiny ručně, nebo upravte záhlaví výkazu.");
    return res;
  }
  res.cols = cols;
  for (let r = hdr + 1; r < raw.length; r++) {
    const R = raw[r] || [], T = txt[r] || [];
    const joined = invNorm(T.join(" "));
    if (!joined) continue;
    let hours = NaN;
    if (cols.hours !== -1) hours = invParseHours(R[cols.hours], T[cols.hours]);
    if ((isNaN(hours) || hours === 0) && cols.start !== -1 && cols.end !== -1) {
      const a = invParseTime(R[cols.start]), b = invParseTime(R[cols.end]);
      if (!isNaN(a) && !isNaN(b)) {
        let mins = b - a; if (mins < 0) mins += 1440;
        if (cols.pause !== -1) mins -= invParsePause(R[cols.pause], T[cols.pause]);
        hours = Math.max(0, mins) / 60;
      }
    }
    // Řádek „Celkem“ do součtu nepočítat – jen pro kontrolu
    if (T.some(t => INV_TOTAL_ROW.test(invNorm(t)))) {
      if (!isNaN(hours) && hours > 0) res.foundTotal = hours;
      continue;
    }
    if (isNaN(hours) || hours <= 0) continue;
    if (hours > 24) res.warnings.push("Řádek " + (r + 1) + ": " + invNum(hours) + " h za jeden řádek – zkontrolujte, zda to není součet.");
    res.rows.push({
      line: r + 1,
      date: cols.date !== -1 ? invFmtDate(R[cols.date], T[cols.date]) : "",
      firma: cols.firma !== -1 ? String(T[cols.firma] || "").trim() : "",
      desc: cols.desc !== -1 ? String(T[cols.desc] || "").trim() : "",
      hours: Math.round(hours * 10000) / 10000,
    });
  }
  if (!res.rows.length) res.warnings.push("Ve výkazu jsem nenašel žádné řádky s hodinami.");
  return res;
}

async function invReadFile(file) {
  const inv = state.inv;
  try {
    await invLoadXlsx();
    const buf = await file.arrayBuffer();
    let wb;
    if (/\.(csv|txt)$/i.test(file.name)) {
      // CSV z českého Excelu bývá ve windows-1250
      let text;
      try { text = new TextDecoder("utf-8", { fatal: true }).decode(buf); }
      catch (e) { text = new TextDecoder("windows-1250").decode(buf); }
      wb = XLSX.read(text.replace(/^﻿/, ""), { type: "string", raw: false });
    } else {
      wb = XLSX.read(new Uint8Array(buf), { type: "array" });
    }
    const sheets = {};
    wb.SheetNames.forEach(n => {
      const ws = wb.Sheets[n];
      const raw = XLSX.utils.sheet_to_json(ws, { header: 1, raw: true, defval: "" });
      const txt = XLSX.utils.sheet_to_json(ws, { header: 1, raw: false, defval: "" });
      sheets[n] = invParseSheet(raw, txt);
    });
    inv.fileName = file.name; inv.sheets = sheets; inv.excluded = {}; inv.firmaFilter = "";
    inv.sheet = wb.SheetNames.find(n => sheets[n].rows.length) || wb.SheetNames[0];
    invPickFirma();
    toast("✅ Výkaz načten: " + file.name);
  } catch (e) {
    alert("Výkaz se nepodařilo přečíst: " + e.message);
  }
  render();
}

// Když výkaz obsahuje více firem, předvybrat tu, která odpovídá zvolené firmě
function invPickFirma() {
  const inv = state.inv, sh = inv.sheets && inv.sheets[inv.sheet];
  inv.firmaFilter = "";
  if (!sh) return;
  const firms = [...new Set(sh.rows.map(r => r.firma).filter(Boolean))];
  if (firms.length < 2) return;
  const c = invClient(); if (!c) return;
  const key = s => invNorm(s).replace(/[^a-z0-9]/g, "").replace(/(spolsro|sro|as|vos|ks|zs)$/, "");
  const cn = key(c.name);
  const hit = cn && firms.find(f => { const fn = key(f); return fn && (fn.includes(cn) || cn.includes(fn)); });
  if (hit) inv.firmaFilter = hit;
}

function invRows() {
  const inv = state.inv, sh = inv.sheets && inv.sheets[inv.sheet];
  if (!sh) return [];
  return sh.rows.filter(r => !inv.firmaFilter || r.firma === inv.firmaFilter);
}
function invHours() {
  const inv = state.inv;
  const manual = invParseHours(inv.manualHours, inv.manualHours);
  if (!inv.sheets) return isNaN(manual) ? 0 : manual;
  return invRows().filter(r => !inv.excluded[r.line]).reduce((s, r) => s + r.hours, 0);
}

// ── Výpočet faktury ────────────────────────────────────────
function invCalc(hours, rate, sup, vatMode) {
  const base = invRound2(hours * rate);
  const payer = sup.vatPayer;
  const mode = !payer ? "none" : vatMode;
  const vat = mode === "dph" ? invRound2(base * INV_VAT_RATE / 100) : 0;
  let total = invRound2(base + vat), rounding = 0;
  if (sup.roundTotal) { const t = Math.round(total); rounding = invRound2(t - total); total = t; }
  return { base, vat, rounding, total, mode };
}

// ── PDF ────────────────────────────────────────────────────
const INV_C = { ink: "#0F172A", dim: "#64748B", line: "#E2E8F0", soft: "#F8FAFC", accent: "#D97706", accentSoft: "#FEF3C7" };

function invPartyBlock(label, p, filled) {
  const lines = [
    { text: label, fontSize: 7.5, bold: true, color: INV_C.accent, characterSpacing: 1.2, margin: [0, 0, 0, 6] },
    { text: p.name || "", bold: true, fontSize: 11.5, color: INV_C.ink, margin: [0, 0, 0, 3] },
  ];
  String(p.street || "").split(/\n/).concat(String(p.city || "").split(/\n/)).filter(Boolean).forEach(l => lines.push({ text: l, fontSize: 9.5, color: INV_C.ink }));
  const ids = [];
  if (p.ico) ids.push({ text: [{ text: "IČO  ", color: INV_C.dim }, p.ico] });
  if (p.dic) ids.push({ text: [{ text: "DIČ  ", color: INV_C.dim }, p.dic] });
  if (ids.length) lines.push({ stack: ids, fontSize: 9.5, margin: [0, 6, 0, 0] });
  return {
    table: { widths: ["*"], body: [[{ stack: lines, margin: [12, 10, 12, 12] }]] },
    layout: { hLineWidth: () => filled ? 0 : 0.8, vLineWidth: () => filled ? 0 : 0.8, hLineColor: () => INV_C.line, vLineColor: () => INV_C.line, fillColor: () => filled ? INV_C.soft : null },
  };
}

function invDocDefinition(i) {
  const s = i.supplier, c = i.client;
  const iban = invIbanOf(s);
  const payer = s.vatPayer;
  const title = payer ? "FAKTURA – DAŇOVÝ DOKLAD" : "FAKTURA";
  const info = (l, v) => ({ stack: [{ text: l, fontSize: 7.5, color: INV_C.dim, characterSpacing: 0.6, margin: [0, 0, 0, 2] }, Object.assign({ text: "–", fontSize: 10, bold: true, color: INV_C.ink }, typeof v === "object" ? v : { text: v || "–" })], margin: [0, 0, 0, 10] });

  const sumRows = [];
  const sumRow = (l, v, o) => sumRows.push([{ text: l, color: INV_C.dim, fontSize: 9.5, alignment: "right" }, Object.assign({ text: v, fontSize: 9.5, alignment: "right", color: INV_C.ink }, o || {})]);
  if (i.mode === "dph") {
    sumRow("Základ daně " + INV_VAT_RATE + " %", invMoney(i.base));
    sumRow("DPH " + INV_VAT_RATE + " %", invMoney(i.vat));
  } else if (i.mode === "pdp") {
    sumRow("Základ daně " + INV_VAT_RATE + " %", invMoney(i.base));
    sumRow("DPH", "daň odvede zákazník");
  } else {
    sumRow("Celkem", invMoney(i.base));
  }
  if (i.rounding) sumRow("Zaokrouhlení", invMoney(i.rounding));

  const legal = [];
  if (i.mode === "pdp") legal.push("Daň odvede zákazník. Režim přenesení daňové povinnosti podle § 92e zákona č. 235/2004 Sb., o dani z přidané hodnoty.");
  if (!payer) legal.push("Dodavatel není plátcem DPH.");

  const qr = iban ? "SPD*1.0*ACC:" + iban + "*AM:" + i.total.toFixed(2) + "*CC:CZK*X-VS:" + String(i.number).replace(/\D/g, "").slice(0, 10) + "*MSG:FAKTURA " + String(i.number).replace(/\*/g, "") : null;

  const contactBits = [s.phone, s.email, s.web].filter(Boolean).join("   •   ");

  return {
    pageSize: "A4",
    pageMargins: [42, 40, 42, 62],
    info: { title: "Faktura " + i.number, author: s.name, subject: i.workText },
    defaultStyle: { font: "Roboto", fontSize: 10, color: INV_C.ink, lineHeight: 1.15 },
    footer: (page, pages) => ({
      margin: [42, 18, 42, 0],
      columns: [
        { text: [s.name, s.register ? " • " + s.register : ""].join(""), fontSize: 7.5, color: INV_C.dim, width: "*" },
        { text: pages > 1 ? "Strana " + page + " / " + pages : "", fontSize: 7.5, color: INV_C.dim, alignment: "right", width: 70 },
      ],
    }),
    background: () => ({ canvas: [{ type: "rect", x: 0, y: 0, w: 595.28, h: 6, color: INV_C.accent }] }),
    content: [
      // Hlavička
      {
        columns: [
          {
            width: "*",
            columns: [
              { width: 38, table: { widths: [38], heights: [38], body: [[{ text: "IS", bold: true, fontSize: 15, color: "#FFFFFF", alignment: "center", margin: [0, 9, 0, 0] }]] }, layout: { hLineWidth: () => 0, vLineWidth: () => 0, fillColor: () => INV_C.accent } },
              { width: "*", margin: [10, 3, 0, 0], stack: [{ text: s.name, bold: true, fontSize: 14 }, { text: "HVAC  •  MaR  •  Montáže", fontSize: 8.5, color: INV_C.dim, characterSpacing: 0.8 }] },
            ],
          },
          {
            width: "auto", alignment: "right",
            stack: [
              { text: title, bold: true, fontSize: payer ? 15 : 20, color: INV_C.ink, characterSpacing: 0.5 },
              { text: [{ text: "číslo  ", color: INV_C.dim, bold: false, fontSize: 10 }, { text: String(i.number), color: INV_C.accent }], bold: true, fontSize: 14, margin: [0, 3, 0, 0] },
            ],
          },
        ],
        margin: [0, 6, 0, 22],
      },
      // Dodavatel / Odběratel
      { columns: [invPartyBlock("DODAVATEL", s, false), invPartyBlock("ODBĚRATEL", c, true)], columnGap: 14, margin: [0, 0, 0, 20] },
      // Údaje o platbě
      {
        columns: [
          { width: 88, stack: [info("DATUM VYSTAVENÍ", invDate(i.issue)), info("FORMA ÚHRADY", "Bankovní převod")] },
          { width: 122, stack: [info(payer ? "DATUM USKUTEČNĚNÍ PLNĚNÍ" : "DATUM PLNĚNÍ", invDate(i.duzp)), info("VARIABILNÍ SYMBOL", String(i.number).replace(/\D/g, ""))] },
          { width: 104, stack: [info("DATUM SPLATNOSTI", invDate(i.due)), info("BANKOVNÍ ÚČET", s.account || "")] },
          { width: "*", stack: [info("BANKA", s.bank || ""), info("IBAN", iban ? { text: invIbanPretty(iban), fontSize: 9.5, noWrap: true } : "")] },
        ],
        columnGap: 10, margin: [0, 0, 0, 12],
      },
      // Položka – pouze popis a částka (žádné hodiny)
      {
        table: {
          headerRows: 1, widths: ["*", 130],
          body: [
            [{ text: "OZNAČENÍ DODÁVKY", style: "th" }, { text: i.mode === "none" ? "CENA" : "CENA BEZ DPH", style: "th", alignment: "right" }],
            [
              { stack: [{ text: i.workText, bold: true, fontSize: 11 }].concat(i.note ? [{ text: i.note, fontSize: 9, color: INV_C.dim, margin: [0, 3, 0, 0] }] : []), margin: [10, 10, 0, 10] },
              { text: invMoney(i.base), alignment: "right", fontSize: 11, bold: true, margin: [0, 10, 10, 10] },
            ],
          ],
        },
        layout: {
          hLineWidth: (k, node) => (k === node.table.body.length ? 0.8 : 0), vLineWidth: () => 0,
          hLineColor: () => INV_C.line, fillColor: (row) => (row === 0 ? INV_C.ink : null),
          paddingTop: () => 0, paddingBottom: () => 0,
        },
        margin: [0, 0, 0, 14],
      },
      // Součty
      {
        columns: [
          { width: "*", text: "" },
          {
            width: 300,
            stack: [
              { table: { widths: ["*", "auto"], body: sumRows }, layout: { hLineWidth: () => 0, vLineWidth: () => 0, paddingTop: () => 2, paddingBottom: () => 2, paddingLeft: (k) => (k === 1 ? 16 : 0), paddingRight: (k) => (k === 1 ? 12 : 0) } },
              {
                margin: [0, 8, 0, 0],
                table: { widths: ["*", "auto"], body: [[
                  { text: "CELKEM K ÚHRADĚ", bold: true, fontSize: 9.5, color: INV_C.ink, characterSpacing: 0.6, noWrap: true, margin: [12, 11, 0, 9] },
                  { text: invMoney(i.total), bold: true, fontSize: 16, color: INV_C.ink, alignment: "right", noWrap: true, margin: [10, 7, 12, 7] },
                ]] },
                layout: { hLineWidth: () => 0, vLineWidth: (k) => (k === 0 ? 3 : 0), vLineColor: () => INV_C.accent, fillColor: () => INV_C.accentSoft },
              },
            ],
          },
        ],
        margin: [0, 0, 0, 18],
      },
      legal.length ? { stack: legal.map(t => ({ text: t, fontSize: 8.5, color: INV_C.dim, margin: [0, 0, 0, 2] })), margin: [0, 0, 0, 18] } : null,
      // QR platba + vystavil
      {
        columns: [
          qr ? {
            width: "auto",
            table: { body: [[{ stack: [{ qr: qr, fit: 92, eccLevel: "M", margin: [0, 0, 0, 4] }, { text: "QR Platba", fontSize: 8, bold: true, alignment: "center", color: INV_C.dim }], margin: [8, 8, 8, 6] }]] },
            layout: { hLineWidth: () => 0.8, vLineWidth: () => 0.8, hLineColor: () => INV_C.line, vLineColor: () => INV_C.line },
          } : { width: "auto", text: "" },
          {
            width: "*", margin: [18, 4, 0, 0],
            stack: [
              { text: "Děkujeme za spolupráci.", bold: true, fontSize: 10.5, margin: [0, 0, 0, 6] },
              s.issuer ? { text: [{ text: "Vystavil: ", color: INV_C.dim }, s.issuer], fontSize: 9 } : null,
              contactBits ? { text: contactBits, fontSize: 9, color: INV_C.dim, margin: [0, 2, 0, 0] } : null,
            ].filter(Boolean),
          },
        ],
        unbreakable: true,
      },
    ].filter(Boolean),
    styles: { th: { fontSize: 7.5, bold: true, color: "#FFFFFF", characterSpacing: 1.2, margin: [10, 7, 10, 7] } },
  };
}

function invFileName(i) { return "Faktura_" + i.number + "_" + safeName(i.client.name) + ".pdf"; }

async function invSavePdf(i) {
  await invLoadPdf();
  const pdf = pdfMake.createPdf(invDocDefinition(i));
  const name = invFileName(i);
  if (IS_NATIVE && window.Capacitor.Plugins.Filesystem && window.Capacitor.Plugins.Share) {
    const b64 = await new Promise(res => pdf.getBase64(res));
    const { Filesystem, Share } = window.Capacitor.Plugins;
    const r = await Filesystem.writeFile({ path: name, data: b64, directory: "CACHE" });
    await Share.share({ title: name, url: r.uri, dialogTitle: "Uložit / odeslat fakturu" });
    return;
  }
  const blob = await new Promise(res => pdf.getBlob(res));
  if (IS_IOS && navigator.canShare) {
    const file = new File([blob], name, { type: "application/pdf" });
    if (navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: name }); return; }
      catch (e) { if (e.name === "AbortError") return; }
    }
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href = url; a.download = name; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
async function invPreview(i) {
  await invLoadPdf();
  const blob = await new Promise(res => pdfMake.createPdf(invDocDefinition(i)).getBlob(res));
  const url = URL.createObjectURL(blob);
  const w = window.open(url, "_blank");
  if (!w) location.href = url;
}

// Sestaví fakturu z aktuálního formuláře (nebo vrátí chybu)
function invBuild() {
  const inv = state.inv, sup = state.invSupplier, c = invClient();
  if (!c) return { error: "Vyberte firmu (odběratele)." };
  const rate = parseFloat(String(c.rate).replace(",", "."));
  if (!(rate > 0)) return { error: "Firma „" + c.name + "“ nemá zadanou hodinovou sazbu." };
  const hours = invHours();
  if (!(hours > 0)) return { error: "Nahrajte výkaz hodin nebo zadejte hodiny ručně." };
  const workType = inv.workType || c.workType || "klima";
  const calc = invCalc(hours, rate, sup, c.vatMode || "pdp");
  const number = (inv.number || invNextNumber(inv.issue)).trim();
  return {
    id: invId(), number, issue: inv.issue, duzp: inv.duzp || inv.issue,
    due: inv.due || invAddDays(inv.issue, c.dueDays || 14),
    supplier: Object.assign({}, sup),
    client: { name: c.name, street: c.street, city: c.city, ico: c.ico, dic: c.dic, email: c.email },
    clientId: c.id, workType, workText: INV_WORK[workType], note: (inv.note || "").trim(),
    hours: Math.round(hours * 100) / 100, rate, // jen pro vnitřní evidenci, do PDF se nepíše
    base: calc.base, vat: calc.vat, rounding: calc.rounding, total: calc.total, mode: calc.mode,
    source: inv.fileName || "ručně zadané hodiny", createdAt: new Date().toISOString(), paid: false,
  };
}

function invSupplierMissing() {
  const s = state.invSupplier, miss = [];
  if (!s.name) miss.push("název"); if (!s.street && !s.city) miss.push("adresa"); if (!s.ico) miss.push("IČO");
  if (s.vatPayer && !s.dic) miss.push("DIČ"); if (!s.account && !s.iban) miss.push("bankovní účet");
  return miss;
}

// ── ARES (veřejný rejstřík firem) ──────────────────────────
async function invAres(ico, target) {
  ico = String(ico || "").replace(/\D/g, "");
  if (ico.length < 6) return toast("Zadejte IČO");
  try {
    const r = await fetch("https://ares.gov.cz/ekonomicke-subjekty-v-be/rest/ekonomicke-subjekty/" + ico.padStart(8, "0"));
    if (!r.ok) throw new Error(r.status === 404 ? "IČO nenalezeno" : "ARES odpověděl chybou " + r.status);
    const d = await r.json(), a = d.sidlo || {};
    target.name = d.obchodniJmeno || target.name;
    target.ico = d.ico || ico;
    if (d.dic) target.dic = d.dic;
    const street = [a.nazevUlice || a.nazevCastiObce || a.nazevObce, [a.cisloDomovni, a.cisloOrientacni].filter(Boolean).join("/")].filter(Boolean).join(" ");
    if (street) target.street = street;
    if (a.psc) target.city = String(a.psc).replace(/(\d{3})(\d{2})/, "$1 $2") + " " + (a.nazevObce || "");
    toast("✅ Načteno z ARES");
  } catch (e) { toast("⚠️ ARES: " + (e.message || "bez připojení")); }
  render();
}

// Vzorový výkaz ke stažení
async function invTemplate() {
  await invLoadXlsx();
  const ws = XLSX.utils.aoa_to_sheet([
    ["Datum", "Firma", "Popis práce", "Od", "Do", "Pauza (min)", "Hodiny"],
    ["3. 11. 2026", "Vzorová firma s.r.o.", "Montáž Cu potrubí, BD Líšeň", "7:00", "15:30", 30, 8],
    ["4. 11. 2026", "Vzorová firma s.r.o.", "Montáž Cu potrubí, BD Líšeň", "7:00", "17:00", 30, 9.5],
    ["Celkem", "", "", "", "", "", 17.5],
  ]);
  ws["!cols"] = [{ wch: 12 }, { wch: 24 }, { wch: 32 }, { wch: 7 }, { wch: 7 }, { wch: 11 }, { wch: 8 }];
  const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, "Výkaz");
  const out = XLSX.write(wb, { bookType: "xlsx", type: "array" });
  const name = "vzor-vykaz-hodin.xlsx";
  if (IS_NATIVE && window.Capacitor.Plugins.Filesystem) {
    let bin = ""; new Uint8Array(out).forEach(b => bin += String.fromCharCode(b));
    const { Filesystem, Share } = window.Capacitor.Plugins;
    const r = await Filesystem.writeFile({ path: name, data: btoa(bin), directory: "CACHE" });
    return Share.share({ title: name, url: r.uri });
  }
  const url = URL.createObjectURL(new Blob([out], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }));
  const a = document.createElement("a"); a.href = url; a.download = name; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

// ── UI ─────────────────────────────────────────────────────
function invInput(label, obj, key, opts) {
  opts = opts || {};
  const d = h("div", { className: "field", style: opts.span ? { gridColumn: opts.span } : {} });
  if (label) d.append(h("label", { className: "lbl" }, label));
  const tag = opts.type === "textarea" ? "textarea" : "input";
  const el = h(tag, { className: "inp", placeholder: opts.ph || "", onInput: e => { obj[key] = e.target.value; }, onChange: () => { if (opts.live) render(); } });
  if (tag === "input") { el.type = opts.type || "text"; if (opts.mode) el.setAttribute("inputmode", opts.mode); }
  else el.setAttribute("rows", opts.rows || "2");
  el.value = obj[key] == null ? "" : obj[key];
  d.append(el);
  return d;
}
function invSelect(label, value, options, onChange) {
  const d = h("div", { className: "field" });
  if (label) d.append(h("label", { className: "lbl" }, label));
  const s = h("select", { className: "inp", onChange: e => onChange(e.target.value) });
  options.forEach(([v, l]) => { const o = h("option", { value: v }, l); if (v === value) o.selected = true; s.append(o); });
  d.append(s);
  return d;
}
const invNote = (txt, color) => h("div", { style: { fontSize: "11px", color: color || "var(--dim)", lineHeight: "1.6", marginTop: "6px" } }, txt);

function renderInvoices(c) {
  invInit();
  const inv = state.inv;
  c.append(h("h2", { className: "sec" }, "🧾 Faktury z výkazu hodin"));
  const views = [["new", "🧾 Nová faktura"], ["clients", "🏢 Firmy a sazby"], ["archive", "📁 Vydané (" + state.invoices.length + ")"], ["supplier", "⚙️ Dodavatel"]];
  c.append(h("div", { className: "flex-wrap" }, views.map(([id, l]) => h("button", { className: "btn btn-ghost btn-sm" + (inv.view === id ? " active" : ""), onClick: () => { inv.view = id; render(); } }, l))));
  if (inv.view === "clients") return invRenderClients(c);
  if (inv.view === "archive") return invRenderArchive(c);
  if (inv.view === "supplier") return invRenderSupplier(c);
  invRenderNew(c);
}

function invRenderNew(c) {
  const inv = state.inv, sup = state.invSupplier;
  const miss = invSupplierMissing();
  if (miss.length) c.append(h("div", { className: "card", style: { borderColor: "rgba(245,158,11,.5)" } },
    h("div", { className: "card-title", style: { color: "var(--accent)" } }, "⚠️ Doplňte údaje dodavatele"),
    invNote("Na faktuře zatím chybí: " + miss.join(", ") + "."),
    h("button", { className: "btn btn-primary btn-sm", style: { marginTop: "10px" }, onClick: () => { inv.view = "supplier"; render(); } }, "⚙️ Vyplnit údaje INNTEO")));

  // 1) Firma
  const c1 = h("div", { className: "card" });
  c1.append(h("div", { className: "card-title" }, "1 · Odběratel"));
  if (!state.invClients.length) {
    c1.append(invNote("Zatím nemáte žádnou firmu. Přidejte ji i s hodinovou sazbou."));
    c1.append(h("button", { className: "btn btn-primary btn-sm", style: { marginTop: "10px" }, onClick: () => { inv.view = "clients"; inv.form = invEmptyClient(); render(); } }, "➕ Přidat firmu"));
  } else {
    if (!invClient()) inv.clientId = state.invClients[0].id;
    c1.append(invSelect("Firma", inv.clientId, state.invClients.map(x => [x.id, x.name]), v => { inv.clientId = v; inv.workType = ""; inv.due = ""; invPickFirma(); render(); }));
    const cl = invClient();
    c1.append(invNote(["Sazba ", h("strong", { style: { color: "var(--text)" } }, invMoney(parseFloat(String(cl.rate).replace(",", ".")) || 0) + "/h"), " · ",
      sup.vatPayer ? (cl.vatMode === "dph" ? "s DPH 21 %" : "přenesená daňová povinnost") : "bez DPH (neplátce)", " · splatnost " + (cl.dueDays || 14) + " dní"]));
  }
  c.append(c1);

  // 2) Druh práce
  const cl = invClient();
  const wt = inv.workType || (cl && cl.workType) || "klima";
  c.append(h("div", { className: "card" },
    h("div", { className: "card-title" }, "2 · Text na faktuře"),
    h("div", { style: { display: "flex", gap: "6px", flexWrap: "wrap" } },
      Object.entries(INV_WORK).map(([k, l]) => h("button", { className: "btn btn-ghost btn-sm" + (wt === k ? " active" : ""), onClick: () => { inv.workType = k; render(); } }, (k === "klima" ? "❄️ " : "🚰 ") + l))),
    h("div", { style: { marginTop: "10px" } }, invInput("Doplňující text pod položkou (nepovinné)", inv, "note", { ph: "např. Stavba BD Líšeň, období 11/2026" })),
    invNote("Na faktuře bude jen tento text a celková částka. Hodiny ani sazba se na ni nevypisují.")));

  // 3) Výkaz
  const c3 = h("div", { className: "card" });
  c3.append(h("div", { className: "card-title" }, "3 · Výkaz hodin"));
  const fi = h("input", { type: "file", accept: ".xlsx,.xls,.xlsm,.ods,.csv,.txt", style: { display: "none" }, onChange: e => { const f = e.target.files[0]; e.target.value = ""; if (f) invReadFile(f); } });
  c3.append(fi);
  c3.append(h("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap" } },
    h("button", { className: "btn btn-primary btn-sm", onClick: () => fi.click() }, inv.sheets ? "🔄 Nahrát jiný výkaz" : "📤 Nahrát výkaz (Excel / CSV)"),
    inv.sheets ? h("button", { className: "btn btn-ghost btn-sm", onClick: () => { inv.sheets = null; inv.fileName = ""; render(); } }, "✖ Zrušit výkaz") : null,
    h("button", { className: "btn btn-ghost btn-sm", onClick: () => invTemplate().catch(e => alert(e.message)) }, "📥 Vzor výkazu")));

  if (!inv.sheets) {
    c3.append(h("div", { style: { marginTop: "12px" } }, invInput("…nebo zadejte celkový počet hodin ručně", inv, "manualHours", { ph: "např. 168 nebo 168:30", mode: "decimal", live: true })));
    c3.append(invNote("Výkaz potřebuje sloupec „Hodiny“ (nebo „Počet hodin“), případně sloupce „Od“, „Do“ a „Pauza“. Řádek „Celkem“ se do součtu nepočítá. Když má výkaz sloupec „Firma“, vyberou se jen řádky zvolené firmy."));
  } else {
    const names = Object.keys(inv.sheets);
    const sh = inv.sheets[inv.sheet];
    c3.append(invNote("📄 " + inv.fileName));
    if (names.length > 1) c3.append(invSelect("List v sešitu", inv.sheet, names.map(n => [n, n + " (" + inv.sheets[n].rows.length + " řádků)"]), v => { inv.sheet = v; inv.excluded = {}; invPickFirma(); render(); }));
    const firms = [...new Set(sh.rows.map(r => r.firma).filter(Boolean))];
    if (firms.length > 1) c3.append(invSelect("Firma ve výkazu", inv.firmaFilter, [["", "— všechny řádky —"]].concat(firms.map(f => [f, f])), v => { inv.firmaFilter = v; render(); }));
    sh.warnings.forEach(w => c3.append(invNote("⚠️ " + w, "var(--accent)")));
    const rows = invRows();
    if (rows.length) {
      const tbl = h("table", { className: "data-table", style: { marginTop: "10px" } });
      tbl.append(h("tr", null, h("th", null, ""), h("th", null, "Datum"), h("th", null, firms.length ? "Firma / popis" : "Popis"), h("th", { style: { textAlign: "right" } }, "Hodiny")));
      rows.forEach(r => {
        const off = !!inv.excluded[r.line];
        const cb = h("input", { type: "checkbox", onChange: e => { if (e.target.checked) delete inv.excluded[r.line]; else inv.excluded[r.line] = true; render(); } });
        cb.checked = !off;
        tbl.append(h("tr", { style: { opacity: off ? ".4" : "1" } }, h("td", null, cb), h("td", null, r.date), h("td", null, [r.firma, r.desc].filter(Boolean).join(" · ")), h("td", { style: { textAlign: "right", fontFamily: "monospace" } }, invNum(r.hours))));
      });
      c3.append(h("div", { style: { overflowX: "auto", maxHeight: "320px", overflowY: "auto" } }, tbl));
      const total = invHours();
      c3.append(h("div", { style: { marginTop: "8px", fontSize: "12px" } }, "Součet: ", h("strong", { style: { color: "var(--accent)", fontFamily: "monospace" } }, invNum(total) + " h"), " (" + rows.filter(r => !inv.excluded[r.line]).length + " řádků)"));
      if (sh.foundTotal != null && !inv.firmaFilter && !Object.keys(inv.excluded).length) {
        const okTot = Math.abs(sh.foundTotal - total) < 0.01;
        c3.append(invNote(okTot ? "✅ Souhlasí s řádkem „Celkem“ ve výkazu (" + invNum(sh.foundTotal) + " h)." : "⚠️ Řádek „Celkem“ ve výkazu uvádí " + invNum(sh.foundTotal) + " h, já jsem sečetl " + invNum(total) + " h. Zkontrolujte výkaz.", okTot ? "var(--green)" : "var(--red)"));
      }
    }
  }
  c.append(c3);

  // 4) Údaje faktury
  if (!inv.number) inv.number = invNextNumber(inv.issue);
  const c4 = h("div", { className: "card" });
  c4.append(h("div", { className: "card-title" }, "4 · Údaje faktury"));
  const g = h("div", { className: "grid2" });
  g.append(invInput("Číslo faktury (= VS)", inv, "number", { mode: "numeric", live: true }));
  g.append(invInput("Datum vystavení", inv, "issue", { type: "date", live: true }));
  g.append(invInput(sup.vatPayer ? "DUZP" : "Datum plnění", inv, "duzp", { type: "date" }));
  if (!inv.due && cl) inv.due = invAddDays(inv.issue, cl.dueDays || 14);
  g.append(invInput("Datum splatnosti", inv, "due", { type: "date" }));
  c4.append(g);
  if (state.invoices.some(x => String(x.number) === String(inv.number).trim())) c4.append(invNote("⚠️ Faktura s tímto číslem už existuje.", "var(--red)"));
  c.append(c4);

  // Souhrn
  const res = invBuild();
  const sc = h("div", { className: "card", style: { borderColor: res.error ? "var(--border)" : "rgba(245,158,11,.5)" } });
  sc.append(h("div", { className: "card-title" }, "💰 Výpočet"));
  if (res.error) sc.append(invNote(res.error));
  else {
    const line = (l, v, strong) => h("div", { style: { display: "flex", justifyContent: "space-between", padding: "4px 0", fontSize: strong ? "15px" : "12px", fontWeight: strong ? 800 : 400, borderTop: strong ? "1px solid var(--border)" : "none", marginTop: strong ? "6px" : "0", paddingTop: strong ? "8px" : "4px" } }, h("span", { style: { color: strong ? "var(--text)" : "var(--dim)" } }, l), h("span", { style: { fontFamily: "monospace", color: strong ? "var(--accent)" : "var(--text)" } }, v));
    sc.append(line(invNum(res.hours) + " h × " + invMoney(res.rate), invMoney(res.base)));
    if (res.mode === "dph") sc.append(line("DPH 21 %", invMoney(res.vat)));
    if (res.mode === "pdp") sc.append(line("DPH", "odvede zákazník"));
    if (res.rounding) sc.append(line("Zaokrouhlení", invMoney(res.rounding)));
    sc.append(line("K úhradě", invMoney(res.total), true));
    sc.append(invNote("Tento výpočet vidíte jen vy. Na faktuře bude: „" + res.workText + "“ a částka " + invMoney(res.total) + "."));
    sc.append(h("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "12px" } },
      h("button", { className: "btn btn-ghost btn-sm", onClick: () => invPreview(invBuild()).catch(e => alert(e.message)) }, "👁️ Náhled"),
      h("button", { className: "btn btn-primary", onClick: () => invIssue() }, "📄 Vystavit fakturu (PDF)")));
  }
  c.append(sc);
}

async function invIssue() {
  const inv = state.inv;
  const i = invBuild();
  if (i.error) return alert(i.error);
  const miss = invSupplierMissing();
  if (miss.length && !confirm("Údaje dodavatele nejsou kompletní (chybí: " + miss.join(", ") + "). Přesto vystavit?")) return;
  if (state.invoices.some(x => String(x.number) === String(i.number)) && !confirm("Faktura č. " + i.number + " už existuje. Vystavit znovu se stejným číslem?")) return;
  try {
    await invSavePdf(i);
  } catch (e) { return alert("PDF se nepodařilo vytvořit: " + e.message); }
  state.invoices.unshift(i); invSaveInvoices();
  toast("✅ Faktura " + i.number + " vystavena");
  inv.number = ""; inv.note = ""; inv.sheets = null; inv.fileName = ""; inv.manualHours = ""; inv.excluded = {};
  render();
}

function invEmptyClient() { return { id: "", name: "", street: "", city: "", ico: "", dic: "", email: "", rate: "", workType: "klima", vatMode: "pdp", dueDays: 14 }; }

function invRenderClients(c) {
  const inv = state.inv;
  if (inv.form) {
    const f = inv.form;
    const card = h("div", { className: "card", style: { borderColor: "rgba(245,158,11,.5)" } });
    card.append(h("div", { className: "card-title" }, f.id ? "✏️ Upravit firmu" : "➕ Nová firma"));
    const g = h("div", { className: "grid2" });
    g.append(invInput("IČO", f, "ico", { mode: "numeric" }));
    g.append(h("div", { className: "field", style: { display: "flex", alignItems: "flex-end" } }, h("button", { className: "btn btn-ghost btn-sm", style: { width: "100%", padding: "9px" }, onClick: () => invAres(f.ico, f) }, "🔎 Doplnit z ARES (online)")));
    g.append(invInput("Název firmy *", f, "name", { span: "1/3" }));
    g.append(invInput("Ulice a číslo", f, "street"));
    g.append(invInput("PSČ a město", f, "city"));
    g.append(invInput("DIČ", f, "dic", { ph: "CZ12345678" }));
    g.append(invInput("E-mail", f, "email", { type: "email" }));
    g.append(invInput("Hodinová sazba (Kč/h, bez DPH) *", f, "rate", { mode: "decimal", ph: "např. 450" }));
    g.append(invInput("Splatnost (dní)", f, "dueDays", { mode: "numeric" }));
    g.append(invSelect("Výchozí druh práce", f.workType, Object.entries(INV_WORK), v => { f.workType = v; }));
    g.append(invSelect("DPH", f.vatMode, Object.entries(INV_VAT), v => { f.vatMode = v; }));
    card.append(g);
    card.append(invNote("Montáž potrubí je stavebně-montážní práce: pokud jste vy i odběratel plátci DPH, fakturuje se obvykle v režimu přenesené daňové povinnosti. V nejasných případech se poraďte s účetní."));
    card.append(h("div", { style: { display: "flex", gap: "8px", marginTop: "12px" } },
      h("button", { className: "btn btn-primary btn-sm", onClick: () => {
        if (!f.name.trim()) return alert("Vyplňte název firmy.");
        if (!(parseFloat(String(f.rate).replace(",", ".")) > 0)) return alert("Vyplňte hodinovou sazbu.");
        if (f.id) state.invClients = state.invClients.map(x => x.id === f.id ? Object.assign({}, f) : x);
        else { f.id = invId(); state.invClients.push(Object.assign({}, f)); }
        state.invClients.sort((a, b) => a.name.localeCompare(b.name, "cs"));
        invSaveClients(); state.inv.clientId = state.inv.clientId || f.id; inv.form = null; toast("✅ Firma uložena"); render();
      } }, "💾 Uložit"),
      h("button", { className: "btn btn-ghost btn-sm", onClick: () => { inv.form = null; render(); } }, "Zrušit")));
    c.append(card);
  } else {
    c.append(h("button", { className: "btn btn-primary btn-sm", style: { marginBottom: "12px" }, onClick: () => { inv.form = invEmptyClient(); render(); } }, "➕ Přidat firmu"));
  }
  if (!state.invClients.length && !inv.form) c.append(invNote("Zatím žádné firmy."));
  state.invClients.forEach(x => {
    const n = state.invoices.filter(i => i.clientId === x.id).length;
    c.append(h("div", { className: "card", style: { padding: "12px 14px" } },
      h("div", { style: { display: "flex", justifyContent: "space-between", gap: "10px", alignItems: "center" } },
        h("div", null,
          h("div", { style: { fontWeight: 700, fontSize: "13px" } }, x.name),
          h("div", { style: { fontSize: "11px", color: "var(--dim)", marginTop: "3px" } }, [x.ico ? "IČO " + x.ico : "", invMoney(parseFloat(String(x.rate).replace(",", ".")) || 0) + "/h", x.vatMode === "dph" ? "DPH 21 %" : "PDP", n + " faktur"].filter(Boolean).join(" · "))),
        h("div", { style: { display: "flex", gap: "6px" } },
          h("button", { className: "btn btn-ghost btn-sm", onClick: () => { inv.form = Object.assign(invEmptyClient(), x); render(); window.scrollTo(0, 0); } }, "✏️"),
          h("button", { className: "btn btn-ghost btn-sm", onClick: () => {
            if (!confirm("Smazat firmu „" + x.name + "“? Vydané faktury zůstanou zachovány.")) return;
            state.invClients = state.invClients.filter(y => y.id !== x.id); invSaveClients(); render();
          } }, "🗑️")))));
  });
}

function invRenderArchive(c) {
  if (!state.invoices.length) return c.append(invNote("Zatím jste nevystavili žádnou fakturu."));
  const unpaid = state.invoices.filter(i => !i.paid).reduce((s, i) => s + i.total, 0);
  c.append(invNote(["Nezaplaceno celkem: ", h("strong", { style: { color: unpaid ? "var(--red)" : "var(--green)" } }, invMoney(unpaid))]));
  state.invoices.forEach(i => {
    const overdue = !i.paid && i.due < today();
    c.append(h("div", { className: "card", style: { padding: "12px 14px", marginTop: "8px", borderColor: overdue ? "rgba(239,68,68,.4)" : "var(--border)" } },
      h("div", { style: { display: "flex", justifyContent: "space-between", gap: "10px", alignItems: "center", flexWrap: "wrap" } },
        h("div", null,
          h("div", { style: { fontWeight: 700, fontSize: "13px" } }, "č. " + i.number + " · " + i.client.name),
          h("div", { style: { fontSize: "11px", color: "var(--dim)", marginTop: "3px" } }, invDate(i.issue) + " · " + (i.workType === "voda" ? "instalatérské" : "klima") + " · " + invNum(i.hours) + " h × " + invMoney(i.rate) + " · splatnost " + invDate(i.due)),
          h("div", { style: { fontSize: "14px", fontWeight: 800, fontFamily: "monospace", color: "var(--accent)", marginTop: "4px" } }, invMoney(i.total),
            h("span", { style: { fontSize: "10px", marginLeft: "8px", color: i.paid ? "var(--green)" : overdue ? "var(--red)" : "var(--dim)" } }, i.paid ? "✓ zaplaceno" : overdue ? "po splatnosti" : "čeká na platbu"))),
        h("div", { style: { display: "flex", gap: "6px", flexWrap: "wrap" } },
          h("button", { className: "btn btn-ghost btn-sm", onClick: () => invSavePdf(i).catch(e => alert(e.message)) }, "📄 PDF"),
          h("button", { className: "btn btn-ghost btn-sm", onClick: () => { i.paid = !i.paid; invSaveInvoices(); render(); } }, i.paid ? "↩︎ Nezaplaceno" : "✓ Zaplaceno"),
          h("button", { className: "btn btn-ghost btn-sm", onClick: () => {
            if (!confirm("Smazat fakturu č. " + i.number + " z evidence?")) return;
            state.invoices = state.invoices.filter(x => x.id !== i.id); invSaveInvoices(); render();
          } }, "🗑️")))));
  });
}

function invRenderSupplier(c) {
  const s = state.invSupplier;
  const card = h("div", { className: "card" });
  card.append(h("div", { className: "card-title" }, "🏢 Údaje dodavatele na faktuře"));
  const g = h("div", { className: "grid2" });
  g.append(invInput("IČO", s, "ico", { mode: "numeric" }));
  g.append(h("div", { className: "field", style: { display: "flex", alignItems: "flex-end" } }, h("button", { className: "btn btn-ghost btn-sm", style: { width: "100%", padding: "9px" }, onClick: () => invAres(s.ico, s) }, "🔎 Doplnit z ARES (online)")));
  g.append(invInput("Název", s, "name", { span: "1/3" }));
  g.append(invInput("Ulice a číslo", s, "street"));
  g.append(invInput("PSČ a město", s, "city"));
  g.append(invInput("DIČ", s, "dic", { ph: "CZ12345678" }));
  g.append(invSelect("Plátce DPH", s.vatPayer ? "1" : "0", [["1", "Ano – plátce DPH"], ["0", "Ne – neplátce DPH"]], v => { s.vatPayer = v === "1"; render(); }));
  g.append(invInput("Zápis v obchodním rejstříku", s, "register", { span: "1/3", ph: "C 123456 vedená u Krajského soudu v Brně" }));
  g.append(invInput("Číslo účtu", s, "account", { ph: "123456789/0100", live: true }));
  g.append(invInput("Banka", s, "bank", { ph: "Komerční banka" }));
  g.append(invInput("IBAN (doplní se sám z čísla účtu)", s, "iban", { span: "1/3", ph: invIban(s.account) ? invIbanPretty(invIban(s.account)) : "CZ…" }));
  g.append(invInput("Vystavil (jméno)", s, "issuer"));
  g.append(invInput("Telefon", s, "phone", { type: "tel" }));
  g.append(invInput("E-mail", s, "email", { type: "email" }));
  g.append(invInput("Web", s, "web"));
  g.append(invSelect("Celkovou částku", s.roundTotal ? "1" : "0", [["1", "zaokrouhlit na celé Kč"], ["0", "nezaokrouhlovat"]], v => { s.roundTotal = v === "1"; }));
  card.append(g);
  if (s.account && !invIban(s.account) && !s.iban) card.append(invNote("⚠️ Číslo účtu zadejte ve tvaru 123456789/0100 (nebo 19-123456789/0100), aby šlo vytvořit IBAN a QR platbu.", "var(--accent)"));
  card.append(h("button", { className: "btn btn-primary btn-sm", style: { marginTop: "10px" }, onClick: () => { invSaveSupplier(); toast("✅ Uloženo"); render(); } }, "💾 Uložit"));
  c.append(card);
}
