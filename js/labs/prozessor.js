/* Labore: Befehlskodierung, Mini-CPU, Pipeline, Out-of-Order, Sprungvorhersage, Cache, Latenzen */
lab('riscv', 'Was in 32 Bit steckt', 'Stelle einen RISC-V-Befehl zusammen und sieh zu, wie er zu einer 32-Bit-Zahl wird. Die Registerfelder liegen in fast allen Formaten an derselben Stelle.', el => {
  const F = { add: ['R', 0x33, 0, 0, 'rd = rs1 + rs2'], sub: ['R', 0x33, 0, 0x20, 'rd = rs1 − rs2'], and: ['R', 0x33, 7, 0, 'rd = rs1 UND rs2'], addi: ['I', 0x13, 0, 0, 'rd = rs1 + Konstante'], lw: ['I', 0x03, 2, 0, 'rd = Speicher[rs1 + Konstante]'], sw: ['S', 0x23, 2, 0, 'Speicher[rs1 + Konstante] = rs2'], beq: ['B', 0x63, 0, 0, 'springe, wenn rs1 = rs2'], lui: ['U', 0x37, 0, 0, 'rd = Konstante × 4096'], jal: ['J', 0x6f, 0, 0, 'rd = Rücksprungadresse, dann springen'] };
  const z = { b: 'addi', rd: 5, r1: 6, r2: 7, im: 42 };
  el.innerHTML += `<div class="steuer">${ctl.wahl('b', 'Befehl', Object.entries(F).map(([k, v]) => [k, k + ' (' + v[0] + '-Format)']), 'addi')}${ctl.regler('rd', 'Zielregister rd', 0, 31, 1, 5)}${ctl.regler('r1', 'Quelle rs1', 0, 31, 1, 6)}${ctl.regler('r2', 'Quelle rs2', 0, 31, 1, 7)}${ctl.regler('im', 'Konstante', -200, 200, 2, 42)}</div><div class="buehne"></div><div class="aus"></div>`;
  binde(el, z, () => {
    const [f, op, f3, f7, was] = F[z.b], b = (v, n) => (v >>> 0 & (n === 32 ? 0xffffffff : 2 ** n - 1)).toString(2).padStart(n, '0'), im = z.im, B = (v, hi, lo) => b(v >> lo, hi - lo + 1);
    const T = { op: [b(op, 7), 'Opcode', 'k'], rd: [b(z.rd, 5), 'rd', 'd'], f3: [b(f3, 3), 'funct3', 'v'], r1: [b(z.r1, 5), 'rs1', 'm'], r2: [b(z.r2, 5), 'rs2', 'm'], f7: [b(f7, 7), 'funct7', 'v'] }, K = (x, n) => [x, n, 'i'];
    const G = { R: [T.f7, T.r2, T.r1, T.f3, T.rd, T.op], I: [K(B(im, 11, 0), 'Konst. [11:0]'), T.r1, T.f3, T.rd, T.op], S: [K(B(im, 11, 5), '[11:5]'), T.r2, T.r1, T.f3, K(B(im, 4, 0), '[4:0]'), T.op], B: [K(B(im, 12, 12) + B(im, 10, 5), '[12|10:5]'), T.r2, T.r1, T.f3, K(B(im, 4, 1) + B(im, 11, 11), '[4:1|11]'), T.op], U: [K(b(im, 20), 'Konstante [31:12]'), T.rd, T.op], J: [K(B(im, 20, 20) + B(im, 10, 1) + B(im, 11, 11) + B(im, 19, 12), '[20|10:1|11|19:12]'), T.rd, T.op] }[f];
    const bits = G.map(g => g[0]).join(''), hex = parseInt(bits, 2).toString(16).padStart(8, '0'); let s = '', x = 14; const w = 20.8;
    G.forEach(([v, n, c]) => { const W = v.length * w; s += S.r(x, 34, W - 2, 44, c); [...v].forEach((q, i) => s += S.t(x + i * w + w / 2 - 1, 62, q, 'mi mono ' + (c === 'd' || c === 'i' ? 'tn' : 'tw'), c === 'k' ? 'style="fill:var(--bg)"' : '')); s += S.t(x + W / 2, 100, n, 'mi ' + (v.length < 6 ? 'ts' : 'tb')) + S.t(x, 26, 31 - Math.round((x - 14) / w), 'ts'); x += W; });
    s += S.t(x - 2, 26, 0, 'ts en');
    $('.buehne', el).innerHTML = S.svg(690, 110, s, 'Bitfelder des Befehls', 'breit');
    const asm = { R: `${z.b} x${z.rd}, x${z.r1}, x${z.r2}`, I: z.b === 'lw' ? `lw x${z.rd}, ${im}(x${z.r1})` : `${z.b} x${z.rd}, x${z.r1}, ${im}`, S: `sw x${z.r2}, ${im}(x${z.r1})`, B: `beq x${z.r1}, x${z.r2}, ${im > 0 ? '+' : ''}${im}`, U: `lui x${z.rd}, ${im & 0xfffff}`, J: `jal x${z.rd}, ${im > 0 ? '+' : ''}${im}` }[f];
    $('.aus', el).innerHTML = werte([['Assembler', `<span class="mono" style="font-size:1.05rem">${asm}</span>`], ['Maschinencode', `<span class="mono" style="font-size:1.05rem">0x${hex}</span>`], ['Wirkung', `<span style="font:600 1.02rem/1.35 var(--sans);color:var(--ink)">${was}</span>`]]) + `<p class="hinweis">${{ R: 'R-Format: drei Register, keine Konstante. Der Opcode sagt nur „Rechenbefehl“, funct3 und funct7 wählen die Operation.', I: 'I-Format: Die 12-Bit-Konstante ersetzt rs2 und funct7. Sie reicht von −2048 bis 2047.', S: 'S-Format: Speichern braucht kein Zielregister. Die Konstante ist geteilt, damit rs1 und rs2 an ihrem Platz bleiben.', B: 'B-Format: Sprungziele sind gerade Adressen, deshalb fehlt Bit 0. Die seltsame Reihenfolge der Bits spart Schaltungen im Dekoder.', U: 'U-Format: lädt die oberen 20 Bit. Zusammen mit addi entsteht jede 32-Bit-Konstante.', J: 'J-Format: Die Sprungweite reicht bis rund ±1 MiB.' }[f]}</p>`;
  }, { rd: v => 'x' + v, r1: v => 'x' + v, r2: v => 'x' + v, im: v => v });
});

/* Assembler und Rechenkern der Mini-CPU, getrennt von der Oberfläche testbar */
const MINI = (() => {
  const ALU = { add: (a, b) => a + b | 0, sub: (a, b) => a - b | 0, and: (a, b) => a & b, or: (a, b) => a | b, xor: (a, b) => a ^ b, slt: (a, b) => a < b ? 1 : 0, sll: (a, b) => a << (b & 31), srl: (a, b) => a >>> (b & 31) | 0, mul: (a, b) => Math.imul(a, b) };
  const BR = { beq: (a, b) => a === b, bne: (a, b) => a !== b, blt: (a, b) => a < b, bge: (a, b) => a >= b };
  function asm(txt) {
    const marke = {}, zeilen = [], fehler = m => { throw new Error(m); };
    txt.split('\n').forEach((roh, nr) => { let s = roh.replace(/#.*/, '').trim(); const m = s.match(/^([A-Za-z_]\w*):\s*/); if (m) { marke[m[1]] = zeilen.length * 4; s = s.slice(m[0].length); } if (s) zeilen.push([s, nr + 1]); });
    const P = zeilen.map(([s, nr], i) => {
      const q = s.toLowerCase().replace(/,/g, ' ').split(/\s+/), op = q[0], org = s.split(/[\s,]+/), E = t => fehler(`Zeile ${nr}: ${t}`);
      const R = t => { const m = /^x(\d+)$/.exec(t || ''); if (!m || +m[1] > 15) E(`„${t ?? ''}“ ist kein Register x0 bis x15`); return +m[1]; }, N = t => { const v = Number(t); if (!Number.isInteger(v)) E(`„${t ?? ''}“ ist keine ganze Zahl`); return v; }, L = t => { if (!(t in marke)) E(`Sprungmarke „${t ?? ''}“ fehlt`); return marke[t]; }, M = t => { const m = /^(-?\d+)\((x\d+)\)$/.exec(t || ''); if (!m) E('Speicheradresse bitte als 0(x5) schreiben'); return [+m[1], R(m[2])]; };
      const o = { s, nr, op, pc: i * 4 };
      if (ALU[op]) return { ...o, art: 'alu', f: op, rd: R(q[1]), r1: R(q[2]), r2: R(q[3]) };
      if (op.endsWith('i') && (ALU[op.slice(0, -1)] || op === 'slli' || op === 'srli')) { const f = op.slice(0, -1); return { ...o, art: 'alu', f, rd: R(q[1]), r1: R(q[2]), im: N(q[3]) }; }
      if (op === 'li') return { ...o, art: 'alu', f: 'add', rd: R(q[1]), r1: 0, im: N(q[2]) };
      if (op === 'mv') return { ...o, art: 'alu', f: 'add', rd: R(q[1]), r1: R(q[2]), im: 0 };
      if (op === 'lw') { const [im, r1] = M(q[2]); return { ...o, art: 'load', f: 'add', rd: R(q[1]), r1, im }; }
      if (op === 'sw') { const [im, r1] = M(q[2]); return { ...o, art: 'store', f: 'add', r2: R(q[1]), r1, im }; }
      if (BR[op]) return { ...o, art: 'br', f: op, r1: R(q[1]), r2: R(q[2]), ziel: L(org[3]) };
      if (op === 'j') return { ...o, art: 'j', ziel: L(org[1]) };
      if (op === 'halt' || op === 'ebreak') return { ...o, art: 'halt' };
      E(`Befehl „${op}“ kennt diese Mini-CPU nicht`);
    });
    if (!P.length) fehler('Das Programm ist leer.');
    return P;
  }
  const neu = (P, mem) => ({ P, x: Array(16).fill(0), mem: Array.from({ length: 16 }, (_, i) => mem?.[i] ?? 0), pc: 0, ph: 0, n: 0, takte: 0, ir: null, a: 0, b: 0, alu: 0, md: 0, halt: false, t: 'Bereit. Der Befehlszähler zeigt auf Adresse 0.', akt: '' });
  function schritt(c) {
    if (c.halt) return c; c.akt = ''; c.takte++;
    if (c.ph === 0) { c.ir = c.P[c.pc / 4]; if (!c.ir) { c.halt = true; c.t = 'Programmende erreicht.'; return c; } c.akt = 'pc im'; c.t = `Holen: Der Befehl an Adresse ${c.pc} wird gelesen: ${c.ir.s}`; c.npc = c.pc + 4; c.ph = 1; return c; }
    const i = c.ir;
    if (c.ph === 1) { c.akt = 'reg'; if (i.art === 'halt') { c.halt = true; c.n++; c.t = 'Halt. Das Programm ist fertig.'; return c; } c.a = c.x[i.r1] ?? 0; c.b = i.r2 !== undefined ? c.x[i.r2] : i.im ?? 0; c.t = i.art === 'j' ? 'Dekodieren: unbedingter Sprung, es werden keine Register gebraucht.' : `Dekodieren: x${i.r1} liefert ${c.a}` + (i.r2 !== undefined ? `, x${i.r2} liefert ${c.x[i.r2]}` : '') + (i.im !== undefined ? `, die Konstante ist ${i.im}` : '') + '.'; c.ph = 2; return c; }
    if (c.ph === 2) {
      c.akt = 'alu'; if (i.art === 'j') { c.npc = i.ziel; c.t = `Ausführen: Der Befehlszähler wird auf ${i.ziel} gesetzt.`; c.akt = 'alu pc'; return ende(c); }
      if (i.art === 'br') { const j = BR[i.f](c.a, c.b); if (j) c.npc = i.ziel; c.alu = j ? 1 : 0; c.t = `Ausführen: Vergleich ${c.a} mit ${c.b}. Bedingung ${j ? 'erfüllt, Sprung nach ' + i.ziel : 'nicht erfüllt, weiter mit dem nächsten Befehl'}.`; c.akt = 'alu pc'; return ende(c); }
      c.alu = ALU[i.f](c.a, i.im ?? c.b); c.t = i.art === 'alu' ? `Ausführen: Das Rechenwerk berechnet ${c.alu}.` : `Ausführen: Das Rechenwerk berechnet die Adresse ${c.alu}.`; c.ph = i.art === 'alu' ? 4 : 3; return c;
    }
    if (c.ph === 3) { c.akt = 'dm'; const w = c.alu / 4; if (!Number.isInteger(w) || w < 0 || w > 15) { c.halt = true; c.t = `Fehler: Adresse ${c.alu} liegt außerhalb des Datenspeichers (0 bis 60, Vielfache von 4).`; return c; } if (i.art === 'load') { c.md = c.mem[w]; c.t = `Speicher: Adresse ${c.alu} enthält ${c.md}.`; c.ph = 4; return c; } c.mem[w] = c.x[i.r2]; c.neuM = w; c.t = `Speicher: ${c.x[i.r2]} wird an Adresse ${c.alu} geschrieben.`; return ende(c); }
    if (c.ph === 4) { c.akt = 'reg'; const v = i.art === 'load' ? c.md : c.alu; if (i.rd) c.x[i.rd] = v; c.neuX = i.rd; c.t = i.rd ? `Zurückschreiben: x${i.rd} erhält ${v}.` : 'Zurückschreiben: x0 ist fest auf 0 verdrahtet, der Wert verfällt.'; return ende(c); }
  }
  const ende = c => { c.pc = c.npc; c.ph = 0; c.n++; return c; };
  return { asm, neu, schritt };
})();
lab('cpu', 'Eine kleine CPU bei der Arbeit', 'Führe ein Programm Phase für Phase aus oder schreibe ein eigenes. Der Prozessor versteht eine Teilmenge von RISC-V mit 16 Registern und 16 Speicherworten.', el => {
  const BSP = {
    summe: ['Summe 1 bis 10', 'li x5, 10        # Zähler\nli x6, 0         # Summe\nrunde:\nadd x6, x6, x5   # Summe += Zähler\naddi x5, x5, -1\nbne x5, x0, runde\nsw x6, 0(x0)     # Ergebnis ablegen\nhalt'],
    fib: ['Fibonacci', 'li x5, 0         # a\nli x6, 1         # b\nli x7, 0         # Adresse\nli x8, 40        # Ende\nrunde:\nsw x5, 0(x7)\nadd x9, x5, x6\nmv x5, x6\nmv x6, x9\naddi x7, x7, 4\nblt x7, x8, runde\nhalt'],
    max: ['Größte Zahl suchen', '# Feld liegt an Adresse 0 bis 28\nlw x5, 0(x0)     # bisher größte\nli x6, 4         # Adresse\nli x7, 32        # Ende\nrunde:\nlw x8, 0(x6)\nbge x5, x8, weiter\nmv x5, x8\nweiter:\naddi x6, x6, 4\nblt x6, x7, runde\nsw x5, 60(x0)\nhalt', [12, 7, 45, 3, 88, 21, 64, 9]]
  };
  let quelle = BSP.summe[1], mem = null, c, err = '';
  el.innerHTML += `<div class="steuer">${ctl.wahl('p', 'Beispielprogramm', Object.entries(BSP).map(([k, v]) => [k, v[0]]), 'summe')}<div class="reihe">${ctl.knopf('ph', 'Nächste Phase')}${ctl.knopf('bef', 'Ganzer Befehl', 1)}${ctl.knopf('lauf', 'Laufen lassen', 1)}${ctl.knopf('null', 'Zurücksetzen', 1)}</div></div><div class="buehne a"></div><p class="hinweis wasnun" aria-live="polite"></p><div class="zwei" style="margin-top:16px"><div><h4 style="margin-top:0">Programm</h4><div class="buehne frei code"></div><details class="tief"><summary>Programm bearbeiten</summary><div><label class="sr" for="cpu-asm">Assemblerprogramm</label><textarea id="cpu-asm" class="asm" spellcheck="false" autocapitalize="off"></textarea><p class="reihe" style="margin-top:10px">${ctl.knopf('ueb', 'Programm übernehmen')}</p><p class="fehler" style="color:var(--bad);font-weight:700" role="alert"></p><p>Verfügbar: <code>add sub and or xor slt sll srl mul</code>, mit Konstante <code>addi andi ori slli</code>, dazu <code>li mv lw sw beq bne blt bge j halt</code>.</p></div></details></div><div><h4 style="margin-top:0">Register</h4><div class="regs"></div><h4>Datenspeicher</h4><div class="mem"></div></div></div><div class="aus"></div>`;
  const ta = $('#cpu-asm', el), z = { p: 'summe' }, lade = () => { try { c = MINI.neu(MINI.asm(quelle), mem); err = ''; } catch (e) { err = e.message; } }; ta.value = quelle; lade();
  const bl = (x, y, w, h, t, sub, an) => S.r(x, y, w, h, an ? 'it' : 'pa', `style="stroke:${an ? 'var(--impl)' : 'var(--ink2)'};stroke-width:${an ? 4 : 1.5}"`) + S.t(x + w / 2, y + 24, t, 'mi tb') + (sub !== '' ? S.t(x + w / 2, y + h - 14, sub, 'mi mono') : '');
  const uhr = takt(el, 260, () => { MINI.schritt(c); mal(); return !c.halt; });
  const mal = () => {
    const A = k => c.akt.split(' ').includes(k), ph = c.ph; let s = '<g transform="translate(0 -38)">';
    s += S.pfeil(108, 95, 140, 95, 'l2') + S.pfeil(260, 95, 296, 95, 'l2') + S.pfeil(420, 75, 456, 75, 'l2') + S.pfeil(420, 118, 456, 118, 'l2') + S.pfeil(556, 95, 588, 95, 'l2') + S.p('M572 95V190H358V160', 'l2') + S.pfeil(358, 172, 358, 152, 'l2') + S.p('M650 150V205H340', 'l2') + S.pfeil(340, 205, 340, 152, 'l2') + S.p('M506 140V225H58V152', 'l2 dash') + S.pfeil(58, 170, 58, 152, 'l2');
    s += bl(12, 45, 96, 105, 'Zähler PC', c.pc, A('pc')) + bl(140, 45, 120, 105, 'Befehle', c.ir ? c.ir.op : '–', A('im')) + bl(296, 45, 124, 105, 'Register', '16 × 32 Bit', A('reg')) + S.p('M456 45L556 68V122L456 150V108L470 97L456 86z', A('alu') ? 'it' : 'pa', `style="stroke:${A('alu') ? 'var(--impl)' : 'var(--ink2)'};stroke-width:${A('alu') ? 4 : 1.5}"`) + S.t(514, 92, 'ALU', 'mi tb') + S.t(514, 112, c.alu, 'mi mono') + bl(588, 45, 118, 105, 'Datenspeicher', '16 Worte', A('dm'));
    s += S.t(430, 184, 'Ergebnis', 'ts') + S.t(430, 220, 'Sprungziel', 'ts') + S.t(662, 200, 'Daten', 'ts') + '</g>';
    const PH = ['Holen', 'Dekodieren', 'Ausführen', 'Speicher', 'Zurückschreiben'], letzte = c.takte === 0 ? -1 : c.akt.includes('im') ? 0 : c.akt.includes('alu') ? 2 : c.akt === 'dm' ? 3 : c.t.startsWith('Dek') || c.t.startsWith('Halt') ? 1 : 4;
    PH.forEach((p, i) => s += S.r(12 + i * 139, 214, 135, 28, i === letzte ? 'i' : 'pb') + S.t(79 + i * 139, 233, p, 'mi ' + (i === letzte ? 'tn tb' : '')));
    $('.a', el).innerHTML = S.svg(718, 250, s, 'Datenpfad der Mini-CPU', 'breit');
    $('.wasnun', el).textContent = err || c.t; $('.fehler', el).textContent = err;
    const jetzt = c.ph === 0 && !c.halt ? c.pc / 4 : c.P.indexOf(c.ir);
    $('.code', el).innerHTML = `<ol class="asmzeilen">${c.P.map((p, i) => `<li class="${i === jetzt ? 'jetzt' : ''}">${String(p.pc).padStart(3, ' ')}  ${esc(p.s)}</li>`).join('')}</ol>`;
    const zelle = (n, v, neu) => `<div style="background:${neu ? 'var(--impl)' : 'var(--bg)'};${neu ? 'color:#15171c;' : ''}padding:4px 7px;line-height:1.25"><span style="font-size:.85rem;opacity:.75">${n}</span><br><b class="mono">${v}</b></div>`;
    $('.regs', el).innerHTML = `<div class="gitter" style="grid-template-columns:repeat(8,minmax(0,1fr))">${c.x.map((v, i) => zelle('x' + i, v, c.neuX === i && i > 0)).join('')}</div>`;
    $('.mem', el).innerHTML = `<div class="gitter" style="grid-template-columns:repeat(8,minmax(0,1fr))">${c.mem.map((v, i) => zelle(i * 4, v, c.neuM === i)).join('')}</div>`;
    $('.aus', el).innerHTML = werte([['ausgeführte Befehle', c.n], ['Takte (eine Phase je Takt)', c.takte], ['Takte je Befehl', c.n ? de(c.takte / c.n, 2) : '–']]);
    const b = $('[data-b=lauf]', el); b.textContent = uhr.an ? 'Anhalten' : 'Laufen lassen'; ['ph', 'bef', 'lauf'].forEach(k => $(`[data-b=${k}]`, el).disabled = c.halt);
  };
  const los = binde(el, z, mal, {}, { ph: () => { uhr.stop(); MINI.schritt(c); }, bef: () => { uhr.stop(); do MINI.schritt(c); while (c.ph && !c.halt); }, lauf: () => uhr.um(), null: () => { uhr.stop(); lade(); }, ueb: () => { uhr.stop(); quelle = ta.value; mem = z.p === 'max' ? BSP.max[2] : null; lade(); } });
  $('select', el).addEventListener('change', () => { uhr.stop(); quelle = BSP[z.p][1]; mem = BSP[z.p][2]; ta.value = quelle; lade(); los(); });
});

const PIPE = {
  /* Fünfstufige Pipeline nach dem Lehrbuchmodell; Rückgabe: Startzeitpunkte je Befehl */
  plan(prog, fwd, rate) {
    const R = [], letzter = {}; let sperre = 0;
    prog.forEach((b, i) => {
      const v = R[i - 1], IF = v ? Math.max(v.ID, sperre) : 1, ID = Math.max(IF + 1, v ? v.EX : 0); let EX = ID + 1, grund = '';
      for (const r of b.r || []) { const p = letzter[r]; if (p === undefined || !r) continue; const q = R[p], n = fwd ? (prog[p].typ === 'load' ? q.EX + 2 : q.EX + 1) : q.EX + 3; if (n > EX) { EX = n; grund = 'x' + r; } }
      if (v) EX = Math.max(EX, v.EX + 1);
      R.push({ IF, ID, EX, ME: EX + 1, WB: EX + 2, grund });
      if (b.w) letzter[b.w] = i;
      if (b.typ === 'br' && b.sprung && !rate) sperre = EX + 1;
    });
    return R;
  }
};
lab('pipeline', 'Fließband mit Hindernissen', 'Jede Zeile ist ein Befehl, jede Spalte ein Takt. Schalte die Weiterleitung ein und aus und vergleiche die Blasen im Fließband.', el => {
  const P = {
    unab: ['Unabhängige Befehle', [['add x1, x10, x11', 1, [10, 11]], ['sub x2, x12, x13', 2, [12, 13]], ['and x3, x14, x15', 3, [14, 15]], ['or  x4, x16, x17', 4, [16, 17]], ['xor x5, x18, x19', 5, [18, 19]]]],
    kette: ['Kette von Abhängigkeiten', [['add x1, x2, x3', 1, [2, 3]], ['sub x4, x1, x5', 4, [1, 5]], ['and x6, x4, x1', 6, [4, 1]], ['or  x7, x6, x4', 7, [6, 4]], ['add x8, x7, x6', 8, [7, 6]]]],
    laden: ['Laden und sofort benutzen', [['lw  x1, 0(x2)', 1, [2], 'load'], ['add x3, x1, x4', 3, [1, 4]], ['lw  x5, 4(x2)', 5, [2], 'load'], ['add x6, x5, x3', 6, [5, 3]], ['sw  x6, 8(x2)', 0, [6, 2], 'store']]],
    umsort: ['Dasselbe, vom Compiler umsortiert', [['lw  x1, 0(x2)', 1, [2], 'load'], ['lw  x5, 4(x2)', 5, [2], 'load'], ['add x3, x1, x4', 3, [1, 4]], ['add x6, x5, x3', 6, [5, 3]], ['sw  x6, 8(x2)', 0, [6, 2], 'store']]],
    sprung: ['Genommener Sprung', [['addi x1, x1, -1', 1, [1]], ['bne  x1, x0, ziel', 0, [1, 0], 'br', 1], ['ziel: lw x3, 0(x4)', 3, [4], 'load'], ['add  x5, x3, x5', 5, [3, 5]], ['addi x4, x4, 4', 4, [4]]]]
  }, z = { p: 'laden', f: true, r: false };
  el.innerHTML += `<div class="steuer">${ctl.wahl('p', 'Befehlsfolge', Object.entries(P).map(([k, v]) => [k, v[0]]), 'laden')}${ctl.haken('f', 'Weiterleitung (Forwarding)', true)}${ctl.haken('r', 'Sprung richtig vorhergesagt', false)}</div><div class="buehne"></div><ul class="legende"><li><i class="f-IF"></i>IF Holen</li><li><i class="f-ID"></i>ID Dekodieren</li><li><i class="f-EX"></i>EX Ausführen</li><li><i class="f-ME"></i>ME Speicher</li><li><i class="f-WB"></i>WB Zurückschreiben</li><li><i class="f-st"></i>Wartetakt</li></ul><div class="aus"></div>`;
  binde(el, z, () => {
    const prog = P[z.p][1].map(([t, w, r, typ = 'alu', sprung]) => ({ t, w, r, typ, sprung })), R = PIPE.plan(prog, z.f, z.r), N = R[R.length - 1].WB; let h = '', st = 0;
    $('[data-k=r]', el).closest('label').style.display = z.p === 'sprung' ? '' : 'none';
    const zeile = (t, f) => `<tr><td class="name">${t}</td>${Array.from({ length: N }, (_, i) => { const q = f(i + 1); return q ? `<td class="f-${q[0]}">${q[1]}</td>` : '<td></td>'; }).join('')}</tr>`;
    prog.forEach((b, i) => { const r = R[i]; st += r.EX - r.ID - 1; h += zeile(b.t, k => k >= r.IF && k < r.ID ? (k === r.IF ? ['IF', 'IF'] : ['st', '·']) : k >= r.ID && k < r.EX ? (k === r.ID ? ['ID', 'ID'] : ['st', '·']) : k === r.EX ? ['EX', 'EX'] : k === r.ME ? ['ME', 'ME'] : k === r.WB ? ['WB', 'WB'] : 0); if (b.typ === 'br' && b.sprung && !z.r) h += zeile('falscher Pfad 1', k => k === r.ID ? ['xx', 'IF'] : k === r.EX ? ['xx', 'ID'] : 0) + zeile('falscher Pfad 2', k => k === r.EX ? ['xx', 'IF'] : 0); });
    $('.buehne', el).innerHTML = `<table class="gantt"><thead><tr><th class="name">Takt</th>${Array.from({ length: N }, (_, i) => `<th>${i + 1}</th>`).join('')}</tr></thead><tbody>${h}</tbody></table>`;
    const fl = z.p === 'sprung' && !z.r ? 2 : 0;
    $('.aus', el).innerHTML = werte([['Takte insgesamt', N], ['ohne Pipeline', prog.length * 5], ['Wartetakte', st], ['verworfene Takte', fl]]) + `<p class="hinweis">${{ unab: 'Ohne Abhängigkeiten verlässt ab Takt 5 in jedem Takt ein Befehl das Fließband. Die Weiterleitung ändert hier nichts.', kette: z.f ? 'Jeder Befehl braucht das Ergebnis des vorigen. Die Weiterleitung reicht es direkt vom Ausgang des Rechenwerks an dessen Eingang zurück, es geht kein Takt verloren.' : 'Ohne Weiterleitung muss jeder Befehl warten, bis das Ergebnis im Register steht. Das kostet jeweils zwei Takte.', laden: z.f ? 'Geladene Daten liegen erst am Ende der Speicherstufe vor. Selbst mit Weiterleitung bleibt ein Wartetakt je Laden.' : 'Laden und sofort benutzen kostet ohne Weiterleitung zwei Takte.', umsort: z.f ? 'Der Compiler hat das zweite Laden vorgezogen. Alle Wartetakte sind verschwunden, das Ergebnis ist dasselbe.' : 'Umsortieren hilft auch ohne Weiterleitung ein Stück.', sprung: z.r ? 'Richtig vorhergesagt: Das Fließband läuft ohne Lücke am Sprungziel weiter.' : 'Die Bedingung steht erst nach der Stufe EX fest. Bis dahin sind zwei Befehle vom falschen Pfad unterwegs, sie werden verworfen.' }[z.p]}</p><p class="modell">Modell: klassische fünfstufige Pipeline. Register werden in der ersten Takthälfte geschrieben und in der zweiten gelesen, Sprünge in EX entschieden.</p>`;
  });
});

const OOO = {
  sim(P, { w, rob, ooo, ren }) {
    const n = P.length, S0 = P.map(() => ({ di: 0, ex: 0, fe: 0, co: 0 })); let t = 0, d = 0, c = 0;
    const deps = P.map((b, i) => { const D = []; for (const r of b.r) for (let j = i - 1; j >= 0; j--) if (P[j].w === r) { D.push([j, 'fertig']); break; } if (!ren) for (let j = i - 1; j >= 0; j--) { if (P[j].w === b.w) D.push([j, 'fertig']); if (P[j].r.includes(b.w)) D.push([j, 'start']); } return D; });
    while (c < n && t < 400) {
      t++; let k = 0; while (c < n && k < w && S0[c].fe && S0[c].fe < t) { S0[c].co = t; c++; k++; }
      let e = 0; for (let i = c; i < d && e < w; i++) { if (S0[i].ex) continue; const ok = S0[i].di < t && deps[i].every(([j, a]) => a === 'fertig' ? S0[j].fe && S0[j].fe < t : S0[j].ex); if (ok) { S0[i].ex = t; S0[i].fe = t + P[i].l - 1; e++; } else if (!ooo) break; }
      k = 0; while (d < n && k < w && d - c < rob) { S0[d].di = t; d++; k++; }
    }
    return { S: S0, T: t };
  }
};
lab('ooo', 'In Reihenfolge oder außer der Reihe?', 'Der erste Befehl lädt Daten, die nicht im Cache liegen. Vergleiche, wie die beiden Kerntypen mit der Wartezeit umgehen.', el => {
  const z = { ooo: 1, w: 2, rob: 8, l: 14, ren: true };
  el.innerHTML += `<div class="steuer">${ctl.seg('ooo', 'Kerntyp', [[0, 'in Reihenfolge'], [1, 'außer der Reihe']], 1)}${ctl.regler('l', 'Dauer des Cache-Fehlschlags', 3, 24, 1, 14)}${ctl.regler('w', 'Breite: Befehle je Takt', 1, 4, 1, 2)}${ctl.regler('rob', 'Plätze im Reorder Buffer', 2, 12, 1, 8)}${ctl.haken('ren', 'Registerumbenennung', true)}</div><div class="buehne"></div><ul class="legende"><li><i class="f-di"></i>Eintritt in das Fenster</li><li><i class="f-warte"></i>wartet</li><li><i class="f-EX"></i>wird ausgeführt</li><li><i class="f-co"></i>Abschluss in Programmreihenfolge</li></ul><div class="aus"></div>`;
  binde(el, z, () => {
    const P = [['lw  x1, 0(x10)', 1, [10], z.l], ['add x2, x1, x3', 2, [1, 3], 1], ['lw  x4, 0(x11)', 4, [11], 3], ['mul x5, x4, x6', 5, [4, 6], 3], ['add x7, x5, x4', 7, [5, 4], 1], ['sub x8, x9, x12', 8, [9, 12], 1], ['xor x1, x8, x13', 1, [8, 13], 1], ['add x14, x1, x7', 14, [1, 7], 1], ['add x15, x2, x8', 15, [2, 8], 1], ['mul x16, x14, x5', 16, [14, 5], 3]].map(([t, w, r, l]) => ({ t, w, r, l }));
    const E = OOO.sim(P, { ...z, ooo: !!z.ooo }), A = OOO.sim(P, { ...z, ooo: !z.ooo }), N = E.T;
    $('.buehne', el).innerHTML = `<table class="gantt"><thead><tr><th class="name">Takt</th>${Array.from({ length: N }, (_, i) => `<th style="min-width:20px">${(i + 1) % 5 === 0 || i === 0 ? i + 1 : `<span class="sr">${i + 1}</span>`}</th>`).join('')}</tr></thead><tbody>${P.map((b, i) => { const s = E.S[i]; return `<tr><td class="name">${b.t}</td>${Array.from({ length: N }, (_, q) => { const t = q + 1; return t === s.di ? '<td class="f-di" style="min-width:20px"></td>' : t >= s.ex && t <= s.fe ? '<td class="f-EX" style="min-width:20px"></td>' : t === s.co ? '<td class="f-co" style="min-width:20px"></td>' : t > s.di && t < s.co ? '<td class="f-warte" style="min-width:20px"></td>' : '<td style="min-width:20px"></td>'; }).join('')}</tr>`; }).join('')}</tbody></table>`;
    const o = z.ooo ? E : A, i = z.ooo ? A : E;
    $('.aus', el).innerHTML = werte([['in Reihenfolge', i.T + ' Takte'], ['außer der Reihe', o.T + ' Takte'], ['Beschleunigung', de(i.T / o.T, 2) + ' ×'], ['Befehle je Takt (IPC)', de(P.length / E.T, 2)]]) + `<p class="hinweis">${!z.ooo ? 'Der zweite Befehl braucht x1 und wartet. Alle anderen stauen sich dahinter, obwohl die meisten nichts mit x1 zu tun haben.' : z.rob < 5 ? 'Das Fenster ist zu klein: Der Kern sieht die unabhängigen Befehle weiter hinten gar nicht. Vergrößere den Reorder Buffer.' : !z.ren ? '„xor x1“ überschreibt ein Register, das vorher noch gebraucht wird. Ohne Umbenennung muss es warten, obwohl es inhaltlich unabhängig ist.' : 'Während der erste Befehl auf den Speicher wartet, rechnet der Kern an unabhängigen Befehlen weiter. Abgeschlossen wird trotzdem in Programmreihenfolge, damit Fehler und Unterbrechungen sauber behandelt werden können.'}</p><p class="modell">Modell: beliebig viele Rechenwerke, je Takt höchstens „Breite“ Befehle eintreten, starten und abschließen. Reale Kerne haben Hunderte Plätze, zum Beispiel 448 in AMDs Zen 5.</p>`;
  }, { l: v => v + ' Takte', w: v => v, rob: v => v }, {});
});

const BPRED = {
  statisch: () => ({ name: 'Statisch: immer springen', sag: () => 1, lern() { } }),
  ein: () => { let s = 0; return { name: '1-Bit: wie beim letzten Mal', sag: () => s, lern(t) { s = t; } }; },
  zwei: () => { let s = 1; return { name: '2-Bit-Zähler', sag: () => s > 1 ? 1 : 0, lern(t) { s = clamp(s + (t ? 1 : -1), 0, 3); }, get s() { return s; } }; },
  hist: () => { let h = 0; const T = Array(64).fill(1); return { name: 'Verlauf (6 Sprünge) + 2-Bit-Zähler', sag: () => T[h] > 1 ? 1 : 0, lern(t) { T[h] = clamp(T[h] + (t ? 1 : -1), 0, 3); h = (h << 1 | t) & 63; } }; }
};
lab('sprung', 'Sprungvorhersage im Wettbewerb', 'Vier Verfahren raten denselben Sprung. Wähle ein Muster und lass es laufen. J steht für „gesprungen“, N für „nicht gesprungen“.', el => {
  const M = { schleife: ['Schleife mit 5 Runden', i => i % 5 < 4 ? 1 : 0], wechsel: ['Immer abwechselnd', i => i % 2], fast: ['Zu 90 % gesprungen', (i, r) => r() < .9 ? 1 : 0], zufall: ['Reiner Zufall', (i, r) => r() < .5 ? 1 : 0], muster: ['Muster JJNJNN', i => +'110100'[i % 6]] }, z = { m: 'schleife', s: 18 };
  let V, i, gut, H, r; const neu = () => { V = Object.fromEntries(Object.keys(BPRED).map(k => [k, BPRED[k]()])); i = 0; gut = { statisch: 0, ein: 0, zwei: 0, hist: 0 }; H = []; r = zufall(11); };
  const geh = () => { const t = M[z.m][1](i++, r), e = { t }; for (const k in V) { const p = V[k].sag(); e[k] = p === t; if (p === t) gut[k]++; V[k].lern(t); } H.push(e); };
  neu(); for (let q = 0; q < 24; q++) geh();
  el.innerHTML += `<div class="steuer">${ctl.wahl('m', 'Sprungmuster', Object.entries(M).map(([k, v]) => [k, v[0]]), 'schleife')}${ctl.regler('s', 'Strafe je Fehlgriff', 5, 25, 1, 18)}<div class="reihe">${ctl.knopf('eins', 'Ein Sprung')}${ctl.knopf('viel', '200 Sprünge', 1)}${ctl.knopf('null', 'Neu', 1)}</div></div><div class="buehne a"></div><h4>Zustand des 2-Bit-Zählers</h4><div class="buehne b"></div><div class="aus"></div>`;
  const los = binde(el, z, () => {
    const L = H.slice(-28), w = 15.5; let s = S.t(210, 20, 'letzte Sprünge', 'ts en') + L.map((e, q) => S.t(222 + q * w + w / 2, 20, e.t ? 'J' : 'N', 'mi mono')).join('');
    Object.keys(V).forEach((k, j) => { const y = 34 + j * 34; s += S.t(210, y + 17, V[k].name, 'en'); L.forEach((e, q) => s += S.r(222 + q * w, y, w - 2, 24, e[k] ? 'd' : 'p') + (e[k] ? '' : S.t(222 + q * w + w / 2 - 1, y + 17, '×', 'mi tw tb'))); s += S.t(222 + 28 * w + 8, y + 17, i ? de(gut[k] / i * 100) + ' %' : '–', 'tb'); });
    $('.a', el).innerHTML = S.svg(716, 172, s, 'Trefferverlauf der vier Verfahren', 'breit');
    const st = V.zwei.s, N = ['sicher nein', 'eher nein', 'eher ja', 'sicher ja']; let b = ''; N.forEach((n, q) => { const x = 80 + q * 180; b += S.c(x, 62, 42, q === st ? 'i' : 'pb') + S.t(x, 58, n.split(' ')[0], 'mi tb ' + (q === st ? 'tn' : '')) + S.t(x, 76, n.split(' ')[1], 'mi tb ' + (q === st ? 'tn' : '')); if (q < 3) b += S.pfeil(x + 45, 48, x + 135, 48, 'l2') + S.t(x + 90, 40, 'J', 'mi tb') + S.pfeil(x + 135, 78, x + 45, 78, 'l2') + S.t(x + 90, 97, 'N', 'mi tb'); });
    $('.b', el).innerHTML = S.svg(700, 112, b, 'Zustandsdiagramm des Zwei-Bit-Zählers, aktuell: ' + N[st], 'breit');
    const best = Object.keys(V).reduce((a, k) => gut[k] > gut[a] ? k : a, 'statisch'), f = 1 - gut[best] / i, f2 = 1 - gut.zwei / i;
    $('.aus', el).innerHTML = werte([['ausgewertete Sprünge', i], ['2-Bit-Zähler: verlorene Takte je 1.000 Befehle', de(200 * f2 * z.s)], ['bestes Verfahren: verlorene Takte', de(200 * f * z.s)]]) + `<p class="hinweis">${{ schleife: 'Das 1-Bit-Verfahren irrt sich bei jeder Schleife zweimal: am Ende und wieder am Anfang. Der 2-Bit-Zähler verzeiht den einen Ausreißer. Nur der Verlauf erkennt die Schleifenlänge ganz.', wechsel: 'Bei strengem Wechsel liegt das 1-Bit-Verfahren immer daneben. Der Verlauf lernt das Muster nach wenigen Durchläufen.', fast: 'Bei einem Sprung mit klarer Neigung kommt kein Verfahren weit über 90 %. Der 1-Bit-Vorhersager ist hier schlechter als stures Raten.', zufall: 'Echter Zufall lässt sich nicht vorhersagen. Programmierer umgehen solche Sprünge mit verzweigungsfreiem Code.', muster: 'Kurze, feste Muster erkennt nur ein Vorhersager mit Verlauf.' }[z.m]}</p><p class="modell">Annahme für die Verluste: Jeder fünfte Befehl ist ein Sprung.</p>`;
  }, { s: v => v + ' Takte' }, { eins: geh, viel: () => { for (let q = 0; q < 200; q++) geh(); }, null: () => { neu(); geh(); } });
  $('select', el).addEventListener('change', () => { neu(); for (let q = 0; q < 24; q++) geh(); los(); });
});

const CACHE = {
  neu(worte, block, wege) { const zl = worte / block, w = Math.min(wege || zl, zl), saetze = zl / w; return { block, w, saetze, zl, S: Array.from({ length: saetze }, () => []), voll: [], gesehen: new Set(), st: { t: 0, erst: 0, kap: 0, konf: 0 }, letzt: null }; },
  zugriff(c, a) {
    const b = Math.floor(a / c.block), s = b % c.saetze, L = c.S[s], i = L.indexOf(b), vi = c.voll.indexOf(b); let art;
    if (i >= 0) { L.splice(i, 1); art = 't'; } else art = !c.gesehen.has(b) ? 'erst' : vi < 0 ? 'kap' : 'konf';
    L.unshift(b); if (L.length > c.w) L.pop(); if (vi >= 0) c.voll.splice(vi, 1); c.voll.unshift(b); if (c.voll.length > c.zl) c.voll.pop(); c.gesehen.add(b); c.st[art]++; c.letzt = { a, b, s, art }; return art;
  }
};
lab('cache', 'Cache-Simulator', 'Ein Programm liest eine Tabelle mit 16 × 16 Werten. Ändere Aufbau und Zugriffsmuster und beobachte, wie viele Zugriffe der Cache abfängt.', el => {
  const rr = zufall(4), Z = Array.from({ length: 512 }, () => rr() * 256 | 0), G = { zeile: ['zeilenweise', i => i % 256, 512], spalte: ['spaltenweise', i => (i % 16) * 16 + (i % 256 >> 4), 512], klein: ['kleiner Bereich, oft wiederholt', i => i % 40, 480], ping: ['zwei Felder im Wechsel', i => i % 2 ? 128 + (i >> 1) % 32 : (i >> 1) % 32, 256], zuf: ['zufällig', i => Z[i % 512], 512] }, z = { g: 'zeile', k: 64, b: 4, w: 2 };
  let c, i; const neu = () => { c = CACHE.neu(z.k, z.b, z.w); i = 0; };
  el.innerHTML += `<div class="steuer">${ctl.wahl('g', 'Zugriffsmuster', Object.entries(G).map(([k, v]) => [k, v[0]]), 'zeile')}<div><b>Kapazität in Worten</b>${ctl.seg('k', 'Kapazität', [[32, '32'], [64, '64'], [128, '128']], 64)}</div><div><b>Worte je Cachezeile</b>${ctl.seg('b', 'Zeilenlänge', [[1, '1'], [2, '2'], [4, '4'], [8, '8']], 4)}</div><div><b>Wege je Satz</b>${ctl.seg('w', 'Assoziativität', [[1, '1'], [2, '2'], [4, '4'], [0, 'voll']], 2)}</div></div><div class="reihe">${ctl.knopf('ein', 'Ein Zugriff')}${ctl.knopf('lauf', 'Laufen lassen', 1)}${ctl.knopf('alle', 'Bis zum Ende', 1)}${ctl.knopf('null', 'Leeren', 1)}</div><div class="zwei" style="margin-top:14px"><div><h4 style="margin-top:0">Hauptspeicher</h4><div class="buehne a"></div></div><div><h4 style="margin-top:0">Cache</h4><div class="buehne b"></div></div></div><div class="aus"></div>`;
  neu(); const zug = () => { if (i >= G[z.g][2]) return false; CACHE.zugriff(c, G[z.g][1](i++)); }, uhr = takt(el, 90, () => { const r = zug(); mal(); return r; }); for (let q = 0; q < 37; q++) zug();
  const mal = () => {
    const drin = new Set(c.S.flat()), l = c.letzt; let s = ''; for (let a = 0; a < 256; a++) { const x = (a % 16) * 20, y = (a >> 4) * 20, b = a / c.block | 0; s += S.r(x, y, 18.5, 18.5, l && l.a === a ? (l.art === 't' ? 'd' : 'p') : drin.has(b) ? 'mt' : 'pb'); }
    $('.a', el).innerHTML = S.svg(320, 320, s, 'Speichertabelle: hellblau sind Werte, die im Cache liegen');
    const zh = clamp(300 / c.saetze, 9.5, 30), zb = 270 / c.w; let q = ''; for (let k = 0; k < c.saetze; k++) for (let w = 0; w < c.w; w++) { const b = c.S[k][w], akt = l && l.s === k && w === 0; const x = c.w > 8 ? 46 + (w % 4) * 68 : 46 + w * zb, y = c.w > 8 ? (w >> 2) * 36 : k * zh, bw = c.w > 8 ? 66 : zb - 2, bh = c.w > 8 ? 34 : zh - 2; q += S.r(x, y, bw, bh, b === undefined ? 'pb' : akt ? (l.art === 't' ? 'd' : 'p') : 'mt'); if (b !== undefined && bh > 13 && bw > 50) q += S.t(x + bw / 2, y + bh / 2 + 5, (b * c.block) + '–' + (b * c.block + c.block - 1), 'mi ts ' + (akt ? (l.art === 't' ? 'tn' : 'tw') : ''), akt ? `style="fill:${l.art === 't' ? '#15171c' : '#fff'}"` : ''); }
    if (c.w <= 8) for (let k = 0; k < c.saetze; k += zh < 16 ? 4 : 1) q += S.t(38, k * zh + Math.min(zh / 2 + 4, 14), 'Satz ' + k, 'ts en', 'style="font-size:12px"');
    $('.b', el).innerHTML = S.svg(320, Math.max(c.w > 8 ? Math.ceil(c.w / 4) * 36 : c.saetze * zh, 60), q, 'Inhalt des Caches nach Sätzen und Wegen');
    const t = c.st, n = t.t + t.erst + t.kap + t.konf, hr = n ? t.t / n : 0;
    $('.aus', el).innerHTML = werte([['Trefferquote', n ? de(hr * 100, 1) + ' %' : '–'], ['Zugriffe', n + ' von ' + G[z.g][2]], ['Erstzugriff verfehlt', t.erst], ['Kapazität verfehlt', t.kap], ['Konflikt verfehlt', t.konf], ['mittlere Zugriffszeit', n ? de(4 + (1 - hr) * 200, 0) + ' Takte' : '–']]) + `<p class="hinweis">${l ? `Zuletzt: Adresse ${l.a}, Block ${l.b}, Satz ${l.s}. ${{ t: 'Treffer.', erst: 'Der Block wurde noch nie gelesen, das ist ein unvermeidbarer Fehlschlag.', kap: 'Der Block war schon einmal da, aber der Cache ist insgesamt zu klein.', konf: 'Der Block wurde verdrängt, obwohl an anderer Stelle Platz gewesen wäre.' }[l.art]} ` : ''}${{ zeile: 'Zeilenweises Lesen nutzt jede geladene Cachezeile vollständig aus.', spalte: hr > .5 ? 'Jetzt passen alle 16 Cachezeilen, die eine Spalte braucht, gleichzeitig hinein. Beim Lesen der nächsten Spalte sind sie noch da.' : 'Spaltenweises Lesen springt jedes Mal 16 Worte weiter. Von jeder geladenen Zeile wird nur ein Wert gebraucht, bevor sie verdrängt wird. Dieselbe Rechnung, nur in anderer Reihenfolge.', klein: 'Passt der Arbeitsbereich in den Cache, kosten nur die ersten Zugriffe Zeit. Stelle 32 Worte ein und vergleiche.', ping: 'Beide Felder landen in denselben Sätzen. Mit nur einem Weg werfen sie sich gegenseitig hinaus, mit zwei Wegen haben beide Platz.', zuf: 'Ohne Muster hilft nur schiere Größe.' }[z.g]}</p><p class="modell">Modell: Verdrängung nach LRU. Rechenannahme: Treffer 4 Takte, Fehlschlag zusätzlich 200 Takte.</p>`;
    $('[data-b=lauf]', el).textContent = uhr.an ? 'Anhalten' : 'Laufen lassen';
  };
  const los = binde(el, z, mal, {}, { ein: () => { uhr.stop(); zug(); }, lauf: () => uhr.um(), alle: () => { uhr.stop(); while (zug() !== false); }, null: () => { uhr.stop(); neu(); } });
  const frisch = () => { uhr.stop(); neu(); while (i < 37) zug(); los(); };
  el.addEventListener('change', e => { if (e.target.tagName === 'SELECT') frisch(); }); el.addEventListener('click', e => { if (e.target.closest('[data-seg]')) frisch(); });
});

lab('latenz', 'Wenn ein Takt eine Sekunde dauerte', 'Zugriffszeiten verschiedener Speicherarten bei 5 GHz, einmal in echter Zeit und einmal auf menschliches Maß gestreckt.', el => {
  const R = [['Register', .2e-9, 'im selben Atemzug'], ['L1-Cache', .8e-9, 'vom Schreibtisch nehmen'], ['L2-Cache', 2.8e-9, 'aus dem Regal holen'], ['L3-Cache', 9e-9, 'in den Nebenraum gehen'], ['Arbeitsspeicher', 75e-9, 'zum Kiosk und zurück'], ['SSD', 60e-6, 'ein verlängertes Wochenende'], ['Festplatte', 8e-3, 'eine Weltumsegelung'], ['Netz: Frankfurt–New York und zurück', 85e-3, 'eine ganze Schulzeit']];
  const dauer = s => s < 60 ? deMax(s, 0) + ' s' : s < 5400 ? de(s / 60, s < 600 ? 1 : 0) + ' min' : s < 172800 ? de(s / 3600, 1) + ' h' : s < 3e7 ? de(s / 86400, 1) + ' Tage' : de(s / 31557600, 1) + ' Jahre';
  el.innerHTML += '<div class="buehne"></div><p class="modell">Größenordnungen: L1 mit 4 und L2 mit 14 Takten sowie L3 mit 8 bis 9 ns nach Messungen an AMDs Zen 4, Arbeitsspeicher typisch 70 bis 100 ns, die übrigen Werte sind übliche Richtwerte. Balken logarithmisch.</p>';
  const x = v => 210 + (Math.log10(v) + 10) / 9.2 * 300; $('.buehne', el).innerHTML = S.svg(700, R.length * 44 + 26, S.t(530, 14, 'gestreckt: 1 Takt = 1 s', 'ts tb') + R.map(([n, v, b], i) => { const y = 24 + i * 44, t = n.length > 20 ? n.split(': ') : [n]; return (t[1] ? S.t(200, y + 11, t[0], 'en tb') + S.t(200, y + 27, t[1], 'en ts') : S.t(200, y + 18, n, 'en tb')) + S.r(210, y, x(v) - 210, 26, i < 4 ? 'i' : i === 4 ? 'v' : 'pb') + S.t(x(v) > 420 ? 218 : x(v) + 8, y + 18, si(v, 's', 2), 'tb ' + (x(v) > 420 && i === 4 ? 'tw' : '')) + S.t(530, y + 11, dauer(v * 5e9), 'tb') + S.t(530, y + 27, b, 'ts'); }).join(''), 'Zugriffszeiten vom Register bis zum Netzwerk', 'breit');
});
