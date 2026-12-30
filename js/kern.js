/* Kern: Hilfsfunktionen, SVG-Bausteine, Formelsatz, Speicher, Register für Labore und Kapitel.
   Klassische Skripte ohne Module, damit die App auch direkt aus dem Dateisystem startet. */
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const de = (x, n = 0) => Number(x).toLocaleString('de-DE', { minimumFractionDigits: n, maximumFractionDigits: n });
const deMax = (x, n = 2) => Number(x).toLocaleString('de-DE', { maximumFractionDigits: n });
const HOCH = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const hoch = n => String(n).split('').map(c => HOCH[c] ?? c).join('');
/* Wissenschaftliche Schreibweise 1,2 · 10⁻³ */
const sci = (x, n = 1) => { if (!x) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); return de(x / 10 ** e, n) + ' · 10' + hoch(e); };
/* Große Zahlen in Worten */
const gross = x => x >= 1e12 ? deMax(x / 1e12, 1) + ' Bio.' : x >= 1e9 ? deMax(x / 1e9, 1) + ' Mrd.' : x >= 1e6 ? deMax(x / 1e6, 1) + ' Mio.' : x >= 1e4 ? de(Math.round(x / 100) * 100) : de(x);
/* SI-Vorsätze */
const si = (x, einheit, n = 3) => {
  if (!x) return '0 ' + einheit;
  const P = [[1e12, 'T'], [1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n'], [1e-12, 'p'], [1e-15, 'f'], [1e-18, 'a']];
  const [f, p] = P.find(q => Math.abs(x) >= q[0] * .9995) || P[P.length - 1];
  return Number((x / f).toPrecision(n)).toLocaleString('de-DE') + ' ' + p + einheit;
};
/* Reproduzierbarer Zufall, damit Zeichnungen bei jedem Aufruf gleich aussehen */
const zufall = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

/* SVG-Bausteine */
const S = {
  r: (x, y, w, h, c = '', a = '') => `<rect x="${+x.toFixed(2)}" y="${+y.toFixed(2)}" width="${+Math.max(0, w).toFixed(2)}" height="${+Math.max(0, h).toFixed(2)}" class="${c}" ${a}/>`,
  l: (x1, y1, x2, y2, c = 'ls', a = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}" ${a}/>`,
  p: (d, c = 'ls', a = '') => `<path d="${d}" class="${c}" ${a}/>`,
  c: (x, y, r, c = '', a = '') => `<circle cx="${+x.toFixed(2)}" cy="${+y.toFixed(2)}" r="${r}" class="${c}" ${a}/>`,
  t: (x, y, s, c = '', a = '') => `<text x="${x}" y="${y}" class="${c}" ${a}>${s}</text>`,
  g: (s, a = '') => `<g ${a}>${s}</g>`,
  pfeil: (x1, y1, x2, y2, c = 'ls', gr = 8) => {
    const w = Math.atan2(y2 - y1, x2 - x1), f = c.replace(/\bl([dpmiv])\b/, '$1').replace(/\bls\b/, 'k').replace(/\bl2\b/, 'k').replace('dash', '');
    const q = (d) => `${(x2 - gr * Math.cos(w + d)).toFixed(1)},${(y2 - gr * Math.sin(w + d)).toFixed(1)}`;
    return S.l(x1, y1, +(x2 - gr * .7 * Math.cos(w)).toFixed(1), +(y2 - gr * .7 * Math.sin(w)).toFixed(1), c) + `<polygon points="${x2},${y2} ${q(.45)} ${q(-.45)}" class="${f}"/>`;
  },
  svg: (w, h, s, label, cls = '') => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}" class="${cls}">${s}</svg>`
};

/* Kleiner TeX-Ausschnitt → MathML (Brüche, Wurzeln, Hoch/Tief, griechische Buchstaben) */
const TEX = (() => {
  const Z = { alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', Delta: 'Δ', epsilon: 'ε', eta: 'η', kappa: 'κ', lambda: 'λ', mu: 'µ', nu: 'ν', pi: 'π', rho: 'ρ', sigma: 'σ', tau: 'τ', phi: 'φ', Phi: 'Φ', omega: 'ω', psi: 'ψ' };
  const O = { cdot: '·', times: '×', approx: '≈', propto: '∝', le: '≤', ge: '≥', lt: '<', gt: '>', ne: '≠', to: '→', infty: '∞', oplus: '⊕', land: '∧', lor: '∨', neg: '¬', pm: '±', quad: '\u2003', ',': '\u2009', sum: '∑', ldots: '…', in: '∈', ll: '≪', gg: '≫' };
  function tok(s) { return s.match(/\\[a-zA-Z]+|\\,|\d+(?:[.,]\d+)?|[a-zA-ZäöüÄÖÜß]{3,}|[a-zA-ZäöüÄÖÜß]|\S/g) || []; }
  function parse(t, stop) {
    let out = [];
    while (t.length && t[0] !== stop) {
      if (t[0] === '^' || t[0] === '_') {
        const b = out.pop() || '<mrow></mrow>'; let sub, sup;
        while (t[0] === '^' || t[0] === '_') { const k = t.shift(), v = atom(t); if (k === '^') sup = v; else sub = v; }
        out.push(b.includes('>∑<') && sub ? `<munder>${b}${sub}</munder>` : sub && sup ? `<msubsup>${b}${sub}${sup}</msubsup>` : sup ? `<msup>${b}${sup}</msup>` : `<msub>${b}${sub}</msub>`);
      } else out.push(atom(t));
    }
    if (stop) t.shift();
    return `<mrow>${out.join('')}</mrow>`;
  }
  function atom(t) {
    const x = t.shift();
    if (x === undefined) return '';
    if (x === '{') return parse(t, '}');
    if (x[0] === '\\') {
      const n = x.slice(1);
      if (n === 'frac') { const a = atom(t), b = atom(t); return `<mfrac>${a}${b}</mfrac>`; }
      if (n === 'sqrt') return `<msqrt>${atom(t)}</msqrt>`;
      if (n === 'bar') return `<mover accent="true">${atom(t)}<mo stretchy="true">‾</mo></mover>`;
      if (n === 'text') { let r = ''; t.shift(); while (t.length && t[0] !== '}') r += t.shift(); t.shift(); return `<mtext>${esc(r.replace(/~/g, '\u00a0'))}</mtext>`; }
      if (n === 'log' || n === 'ln' || n === 'exp' || n === 'min' || n === 'max') return `<mi mathvariant="normal">${n}</mi><mspace width=".15em"/>`;
      if (Z[n]) return `<mi>${Z[n]}</mi>`;
      return `<mo>${esc(O[n] ?? n)}</mo>`;
    }
    if (/^\d/.test(x)) return `<mn>${x}</mn>`;
    if (/^[a-zA-ZäöüÄÖÜß]+$/.test(x)) return `<mi>${x}</mi>`;
    return `<mo${/[()[\]|]/.test(x) ? ' stretchy="false"' : ''}>${x === '-' ? '−' : esc(x)}</mo>`;
  }
  return (s, block) => `<math${block ? ' display="block"' : ''}>${parse(tok(s))}</math>`;
})();

/* Register */
const LABS = {}, KAPITEL = [], KAP = {};
const lab = (name, titel, text, start) => { LABS[name] = { name, titel, text, start }; };
const TEILE = [
  { id: 'geschichte', name: 'Geschichte', text: 'Wie aus Relais und Germaniumkristallen eine Industrie wurde, die Billionen Schalter auf einem Wafer fertigt.', tt: '#fff' },
  { id: 'physik', name: 'Physik des Transistors', text: 'Warum Silizium schaltet und weshalb Transistoren heute anders aussehen als vor 20 Jahren.', tt: '#fff' },
  { id: 'fertigung', name: 'Fertigung', text: 'Vom Quarzsand über Licht mit 13,5 nm Wellenlänge bis zur Frage, wie viele Chips am Ende funktionieren.', tt: '#fff' },
  { id: 'logik', name: 'Digitale Logik', text: 'Aus Schaltern werden Gatter, aus Gattern Rechenwerke und Speicher.', tt: '#fff' },
  { id: 'prozessor', name: 'Der Prozessor', text: 'Wie Befehle gelesen, überlappt, umsortiert und vorhergesagt werden.', tt: '#fff' },
  { id: 'system', name: 'Parallele Systeme', text: 'Viele Kerne, Grafikprozessoren, KI-Beschleuniger, Chiplets und das, was danach kommt.', tt: '#15171c' }
];
const TEIL = Object.fromEntries(TEILE.map(t => [t.id, t]));
const kapitel = k => { k.nr = KAPITEL.length + 1; KAPITEL.push(k); KAP[k.id] = k; };

/* Bedienelemente für Labore */
let uid = 0;
const ctl = {
  regler: (key, name, min, max, step, val) => { const id = 'r' + (++uid) + '-' + key; return `<label class="regler" for="${id}"><span>${name}<output data-o="${key}"></output></span><input type="range" id="${id}" data-k="${key}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`; },
  seg: (key, name, opts, val) => `<div><span class="sr" id="s${++uid}">${name}</span><div class="seg" role="group" aria-labelledby="s${uid}" data-seg="${key}">${opts.map(([v, t]) => `<button type="button" data-v="${v}" aria-pressed="${String(v) === String(val)}">${t}</button>`).join('')}</div></div>`,
  haken: (key, name, val) => { const id = 'h' + (++uid) + '-' + key; return `<label class="haken" for="${id}"><input type="checkbox" id="${id}" data-k="${key}" ${val ? 'checked' : ''}>${name}</label>`; },
  wahl: (key, name, opts, val) => { const id = 'w' + (++uid) + '-' + key; return `<label class="regler" for="${id}"><span>${name}</span><select id="${id}" data-k="${key}">${opts.map(([v, t]) => `<option value="${v}" ${String(v) === String(val) ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`; },
  knopf: (key, name, leise) => `<button type="button" class="btn ${leise ? 'leise' : ''}" data-b="${key}">${name}</button>`
};
/* Verdrahtet Regler, Umschalter und Knöpfe eines Labors mit einem Zustandsobjekt */
function binde(el, z, zeichne, fmt = {}, knoepfe = {}) {
  const zeig = () => { for (const k in fmt) { const o = $(`[data-o="${k}"]`, el); if (o) o.textContent = fmt[k](z[k], z); } };
  const los = () => { zeig(); zeichne(); };
  el.addEventListener('input', e => {
    const k = e.target.dataset?.k; if (!k) return;
    const t = e.target;
    z[k] = t.type === 'checkbox' ? t.checked : t.type === 'range' ? +t.value : (typeof z[k] === 'number' ? +t.value : t.value);
    los();
  });
  el.addEventListener('click', e => {
    const s = e.target.closest('[data-seg] button');
    if (s) {
      const k = s.parentElement.dataset.seg;
      z[k] = typeof z[k] === 'number' ? +s.dataset.v : s.dataset.v;
      $$('button', s.parentElement).forEach(b => b.setAttribute('aria-pressed', b === s));
      return los();
    }
    const b = e.target.closest('[data-b]');
    if (b && knoepfe[b.dataset.b]) { knoepfe[b.dataset.b](b); los(); }
  });
  los();
  return los;
}
const werte = liste => `<dl class="werte">${liste.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;

/* Abspielen: läuft nur, solange das Labor im Dokument steht */
function takt(el, ms, fn) {
  let h = 0;
  const stop = () => { clearInterval(h); h = 0; };
  return { get an() { return !!h; }, stop, um() { if (h) stop(); else h = setInterval(() => { if (!el.isConnected) return stop(); if (fn() === false) { stop(); } }, ms); } };
}

/* Speicher: lokal sofort, zusätzlich privat pro Person in der Artefakt-Datenbank (wenn verfügbar) */
const STAND = (() => {
  const KEY = 'chip-lernapp-v1';
  let s = { gelesen: {}, quiz: {}, karten: {}, letztes: '', pruefung: [] };
  try { Object.assign(s, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { }
  let ref = null, h = 0; const hoerer = [];
  const lokal = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { } };
  const misch = (a, b) => {
    const r = { gelesen: { ...b.gelesen, ...a.gelesen }, quiz: { ...b.quiz }, karten: { ...b.karten }, letztes: a.letztes || b.letztes || '', pruefung: [...(a.pruefung || [])] };
    for (const k in a.quiz) if (!r.quiz[k] || a.quiz[k].best >= r.quiz[k].best) r.quiz[k] = a.quiz[k];
    for (const k in a.karten) if (!r.karten[k] || a.karten[k].z >= r.karten[k].z) r.karten[k] = a.karten[k];
    for (const p of b.pruefung || []) if (!r.pruefung.some(q => q.z === p.z)) r.pruefung.push(p);
    r.pruefung.sort((x, y) => x.z - y.z); r.pruefung = r.pruefung.slice(-20);
    return r;
  };
  const fern = () => { if (!ref) return; clearTimeout(h); h = setTimeout(() => ref.set(JSON.parse(JSON.stringify(s))).catch(() => { }), 900); };
  (async () => {
    try {
      const c = window.claude; if (!c?.use) return;
      const [db, user] = await Promise.all([c.use('db'), c.use('user')]);
      if (!db || !user) return;
      const id = await user.id(); if (!id) return;
      const r = db.doc('data/users/' + id + '/fortschritt');
      const snap = await r.get();
      if (snap.metadata?.fromCache) return;
      if (snap.exists) { const alt = JSON.stringify(s); s = misch(s, snap.data()); lokal(); if (JSON.stringify(s) !== alt) hoerer.forEach(f => f()); }
      ref = r; fern();
    } catch { }
  })();
  return {
    get d() { return s; },
    aendere(f) { f(s); lokal(); fern(); hoerer.forEach(g => g()); },
    beobachte(f) { hoerer.push(f); },
    leeren() { s = { gelesen: {}, quiz: {}, karten: {}, letztes: '', pruefung: [] }; lokal(); fern(); hoerer.forEach(g => g()); }
  };
})();
