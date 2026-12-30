/* Labore: Amdahl, MESI, SIMT, systolisches Feld, Energie, Packaging */
lab('amdahl', 'Wie viel bringen mehr Kerne?', 'Amdahl hält die Aufgabe fest und fragt, wie viel schneller sie fertig wird. Gustafson lässt die Aufgabe mit der Maschine wachsen.', el => {
  const z = { p: 95, n: 5 };
  el.innerHTML += `<div class="steuer">${ctl.regler('p', 'Parallelisierbarer Anteil', 50, 99.9, .1, 95)}${ctl.regler('n', 'Kerne', 0, 12, 1, 5)}</div><div class="buehne"></div><div class="aus"></div>`;
  binde(el, z, () => {
    const p = z.p / 100, N = 2 ** z.n, A = n => 1 / (1 - p + p / n), G = n => 1 - p + p * n, X = 60, W = 580, H = 250, x = k => X + k / 12 * W, y = v => 14 + H - Math.log2(v) / 12 * H; let s = '';
    for (let k = 0; k <= 12; k += 2) s += S.l(x(k), 14, x(k), 14 + H, 'lh') + S.t(x(k), H + 34, de(2 ** k), 'ts mi') + S.l(X, y(2 ** k), X + W, y(2 ** k), 'lh') + S.t(X - 8, y(2 ** k) + 4, de(2 ** k), 'ts en');
    const K = f => Array.from({ length: 121 }, (_, i) => (i ? 'L' : 'M') + x(i / 10).toFixed(1) + ' ' + y(f(2 ** (i / 10))).toFixed(1)).join(''); const g = 1 / (1 - p);
    s += S.p(K(n => n), 'l2 dash') + S.p(K(G), 'li') + S.p(K(A), 'lm') + S.l(X, y(g), X + W, y(g), 'l2 dash') + S.t(X + 8, y(g) - 7, 'Obergrenze ' + de(g, 0) + ' ×', 'ts tb') + S.t(x(12) - 6, y(A(4096)) + (g > 500 ? 30 : 20), 'Amdahl', 'en tb') + S.t(x(9.2), y(G(2 ** 9.2)) + 26, 'Gustafson', 'tb') + S.c(x(z.n), y(A(N)), 7, 'm', 'style="stroke:var(--bg);stroke-width:2"') + S.c(x(z.n), y(G(N)), 7, 'i', 'style="stroke:var(--bg);stroke-width:2"') + S.t(X + W, H + 54, 'Zahl der Kerne', 'ts en') + S.t(X, 4, 'Beschleunigung', 'ts');
    $('.buehne', el).innerHTML = S.svg(660, 336, S.g(s, 'transform="translate(0 12)"'), 'Beschleunigung nach Amdahl und Gustafson', 'breit');
    $('.aus', el).innerHTML = werte([['Amdahl', de(A(N), 1) + ' ×'], ['Auslastung der Kerne', de(A(N) / N * 100, 0) + ' %'], ['Gustafson', de(G(N), 1) + ' ×'], ['Grenze bei unendlich vielen Kernen', de(g, 0) + ' ×']]) + `<p class="hinweis">Schon ${de(100 - z.p, 1)} % serieller Anteil deckeln den Gewinn bei Faktor ${de(g, 0)}. Deshalb kombinieren heutige Chips wenige sehr schnelle Kerne für den seriellen Teil mit vielen sparsamen für den Rest.</p>`;
  }, { p: v => de(v, 1) + ' %', n: v => de(2 ** v) });
});

const MESI = {
  neu: () => ({ z: ['I', 'I', 'I'], v: [0, 0, 0], mem: 7, log: [], bus: 0, wert: 7 }),
  lese(c, k) { if (c.z[k] !== 'I') { c.log.unshift(`Kern ${k + 1} liest ${c.v[k]} aus dem eigenen Cache. Kein Busverkehr.`); return; } c.bus++; const a = [0, 1, 2].filter(j => j !== k && c.z[j] !== 'I'); if (a.length) { const m = a.find(j => c.z[j] === 'M'); if (m !== undefined) c.mem = c.v[m]; a.forEach(j => c.z[j] = 'S'); c.v[k] = c.v[a[0]]; c.z[k] = 'S'; c.log.unshift(m !== undefined ? `Kern ${k + 1} fragt über den Bus. Kern ${m + 1} hat die geänderte Fassung, liefert sie und schreibt sie zurück. Beide sind jetzt „geteilt“.` : `Kern ${k + 1} fragt über den Bus. Andere Caches haben die Zeile auch, alle stehen auf „geteilt“.`); } else { c.v[k] = c.mem; c.z[k] = 'E'; c.log.unshift(`Kern ${k + 1} holt die Zeile aus dem Speicher. Niemand sonst hat sie: Zustand „exklusiv“.`); } },
  schreibe(c, k) { c.wert++; const a = [0, 1, 2].filter(j => j !== k && c.z[j] !== 'I'), alt = c.z[k]; if (alt === 'M' || alt === 'E') c.log.unshift(`Kern ${k + 1} schreibt ${c.wert}. Er besitzt die Zeile allein, der Bus bleibt still.`); else { c.bus++; const m = a.find(j => c.z[j] === 'M'); if (m !== undefined) c.mem = c.v[m]; a.forEach(j => c.z[j] = 'I'); c.log.unshift(`Kern ${k + 1} meldet den Schreibwunsch auf dem Bus` + (a.length ? `, ${a.map(j => 'Kern ' + (j + 1)).join(' und ')} ${a.length > 1 ? 'verwerfen ihre' : 'verwirft seine'} Kopie.` : ' und holt die Zeile exklusiv.')); } c.v[k] = c.wert; c.z[k] = 'M'; }
};
lab('mesi', 'Drei Kerne, eine Speicherzeile', 'Lass die Kerne lesen und schreiben. Das MESI-Protokoll sorgt dafür, dass nie zwei verschiedene Fassungen derselben Zeile benutzt werden.', el => {
  let c = MESI.neu(); MESI.lese(c, 0); MESI.lese(c, 1); const N = { M: ['Modified', 'geändert', 'p'], E: ['Exclusive', 'exklusiv', 'i'], S: ['Shared', 'geteilt', 'm'], I: ['Invalid', 'ungültig', 'pb'] };
  el.innerHTML += `<div class="steuer">${[0, 1, 2].map(k => `<div class="reihe"><b>Kern ${k + 1}</b>${ctl.knopf('l' + k, 'liest', 1)}${ctl.knopf('s' + k, 'schreibt')}</div>`).join('')}</div><div class="buehne"></div><div class="aus"></div>`;
  const K = { null: () => c = MESI.neu(), fs: () => { for (let i = 0; i < 6; i++) MESI.schreibe(c, i % 2); } }; [0, 1, 2].forEach(k => { K['l' + k] = () => MESI.lese(c, k); K['s' + k] = () => MESI.schreibe(c, k); });
  binde(el, {}, () => {
    let s = ''; [0, 1, 2].forEach(k => { const x = 20 + k * 220, q = N[c.z[k]], w = c.z[k] === 'M' || c.z[k] === 'S' ? 'tw' : c.z[k] === 'E' ? 'tn' : ''; s += S.r(x, 10, 200, 46, 'k') + `<text x="${x + 100}" y="39" class="mi tb" style="fill:var(--bg)">Kern ${k + 1}</text>` + S.l(x + 100, 56, x + 100, 76, 'ls') + S.r(x, 76, 200, 92, q[2]) + S.t(x + 100, 104, q[0] + ' (' + q[1] + ')', 'mi tb ' + w) + S.t(x + 100, 142, c.z[k] === 'I' ? 'keine gültige Kopie' : 'Wert ' + c.v[k], 'mi ' + (c.z[k] === 'I' ? '' : 'tk ') + w) + S.l(x + 100, 168, x + 100, 200, 'ls'); });
    s += S.r(20, 200, 640, 22, 'v') + S.t(340, 216, 'Bus: alle hören mit', 'mi tw tb') + S.l(340, 222, 340, 246, 'ls') + S.r(230, 246, 220, 50, 'pa', 'style="stroke:var(--ink2);stroke-width:1.5"') + S.t(340, 276, 'Arbeitsspeicher: ' + c.mem + (c.z.includes('M') ? ' (veraltet)' : ''), 'mi tb');
    $('.buehne', el).innerHTML = S.svg(680, 304, s, 'Zustand der Speicherzeile in drei Caches', 'breit');
    $('.aus', el).innerHTML = `<div class="reihe">${ctl.knopf('fs', 'Kern 1 und 2 schreiben 6-mal abwechselnd', 1)}${ctl.knopf('null', 'Zurücksetzen', 1)}</div>` + werte([['Busvorgänge', c.bus]]) + `<ul class="log" style="margin-top:12px">${c.log.length ? c.log.slice(0, 12).map(t => `<li>${t}</li>`).join('') : '<li>Noch keine Zugriffe. Lass zuerst Kern 1 lesen.</li>'}</ul><p class="hinweis">Wenn zwei Kerne abwechselnd dieselbe Zeile beschreiben, wandert sie bei jedem Schreibvorgang über den Bus. Das passiert auch, wenn sie verschiedene Variablen in derselben Zeile benutzen („false sharing“).</p>`;
  }, {}, K);
});

lab('simt', 'Verzweigung auf der Grafikkarte', 'Acht Threads teilen sich eine Befehlssteuerung. Verzweigen sie unterschiedlich, laufen beide Zweige nacheinander, und ein Teil der Rechenwerke steht still.', el => {
  const z = { m: 'halb', i: 3 }, M = { alle: ['alle gleich', '11111111'], halb: ['halb und halb', '10110100'], einer: ['ein Ausreißer', '11101111'] };
  const P = [['x = lade(i)', 1], ['wenn x > 0:', 1], ['   y = x * 2', 2], ['   y = y + 1', 2], ['sonst:', 0], ['   y = -x', 3], ['   y = wurzel(y)', 3], ['speichere(i, y)', 1]];
  el.innerHTML += `<div class="steuer">${ctl.seg('m', 'Verteilung der Bedingung', Object.entries(M).map(([k, v]) => [k, v[0]]), 'halb')}<div class="reihe">${ctl.knopf('weiter', 'Nächster Befehl')}${ctl.knopf('null', 'Von vorn', 1)}</div></div><div class="buehne"></div><div class="aus"></div>`;
  binde(el, z, () => {
    const ma = [...M[z.m][1]].map(Number), akt = a => ma.map(q => a === 1 ? 1 : a === 2 ? q : a === 3 ? 1 - q : 0), Z = P.map((p, j) => [p[0], akt(p[1]), j]).filter(p => p[1].some(Boolean) || p[2] === 4); let nr = 0; const F = Z.map(q => q[2] === 4 ? -1 : nr++), n = nr; z.i = clamp(z.i, 0, n); let s = '';
    for (let t = 0; t < 8; t++) s += S.t(250 + t * 54, 18, 'T' + t, 'mi tb');
    let busy = 0; Z.forEach(([t, a], j) => { const y = 28 + j * 32, jetzt = F[j] === z.i, da = F[j] >= 0 && F[j] < z.i; s += (jetzt ? S.r(4, y, 212, 28, 'i') : '') + `<text x="12" y="${y + 19}" class="mono ${jetzt ? 'tn' : ''}" style="white-space:pre">${t}</text>`; if (F[j] >= 0) a.forEach((q, k) => { if (da && q) busy++; s += S.r(226 + k * 54, y, 50, 28, da || jetzt ? (q ? 'm' : 'pb') : 'pa') + ((da || jetzt) && !q ? S.t(251 + k * 54, y + 19, 'ruht', 'mi ts') : ''); }); });
    $('.buehne', el).innerHTML = S.svg(664, 34 + Z.length * 32, s, 'Ausführungsmaske der acht Threads', 'breit'); const inst = z.i;
    $('.aus', el).innerHTML = werte([['ausgegebene Befehle', inst + ' von ' + n], ['Auslastung der Rechenwerke', inst ? de(busy / (inst * 8) * 100) + ' %' : '–']]) + `<p class="hinweis">${z.m === 'alle' ? 'Alle Threads nehmen denselben Weg. Der andere Zweig entfällt ganz, die Rechenwerke sind voll ausgelastet.' : z.m === 'einer' ? 'Ein einziger abweichender Thread genügt, damit die ganze Gruppe beide Zweige durchläuft.' : 'Eine Bitmaske schaltet Rechenwerke ab, deren Thread gerade nicht an der Reihe ist. Am Ende der Verzweigung laufen alle wieder gemeinsam.'}</p><p class="modell">NVIDIA fasst 32 Threads zu einem „Warp“ zusammen. Hier sind es acht, damit das Bild übersichtlich bleibt.</p>`;
    $('[data-b=weiter]', el).disabled = z.i >= n;
  }, {}, { weiter: () => z.i++, null: () => z.i = 0 });
  el.addEventListener('click', e => { if (e.target.closest('[data-seg]')) { z.i = 0; $('[data-b=weiter]', el).disabled = false; } }, true);
});

const SYS = {
  /* Gewichte ruhen in den Zellen, x läuft nach rechts, Teilsummen laufen nach unten: y = x · W */
  lauf(W, X) {
    const n = W.length, m = X.length, T = m + 2 * n - 1, B = []; let x = W.map(r => r.map(() => null)), p = W.map(r => r.map(() => null)); const Y = Array.from({ length: m }, () => Array(n).fill(null));
    for (let t = 0; t <= T; t++) {
      B.push({ x: x.map(r => [...r]), p: p.map(r => [...r]), Y: Y.map(r => [...r]) }); if (t === T) break; const nx = x.map(r => [...r]), np = p.map(r => [...r]);
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const ein = j ? x[i][j - 1] : (t - i >= 0 && t - i < m ? X[t - i][i] : null); nx[i][j] = ein; np[i][j] = ein === null ? null : (i ? p[i - 1][j] ?? 0 : 0) + ein * W[i][j]; }
      x = nx; p = np; for (let j = 0; j < n; j++) { const k = t - (n - 1) - j; if (k >= 0 && k < m) Y[k][j] = p[n - 1][j]; }
    } return B;
  }
};
lab('systolisch', 'Ein Rechenfeld im Takt', 'Das Feld multipliziert zwei 3×3-Matrizen. Die Gewichte ruhen in den Zellen, die Eingaben strömen von links hindurch, die Teilsummen wandern nach unten.', el => {
  const W = [[2, 0, 1], [1, 3, 0], [0, 1, 2]], X = [[1, 2, 3], [4, 5, 6], [7, 8, 9]], B = SYS.lauf(W, X), z = { t: 2 };
  el.innerHTML += `<div class="steuer">${ctl.regler('t', 'Takt', 0, B.length - 1, 1, 2)}<div class="reihe">${ctl.knopf('w', 'Nächster Takt')}${ctl.knopf('lauf', 'Abspielen', 1)}</div></div><div class="buehne"></div><div class="aus"></div>`;
  const r = () => $('input[type=range]', el), uhr = takt(el, 900, () => { z.t = z.t >= B.length - 1 ? 0 : z.t + 1; r().value = z.t; los(); });
  const los = binde(el, z, () => {
    const b = B[z.t], n = 3, g = 92, X0 = 230, Y0 = 60; let s = S.t(X0 + 138, 24, 'Gewichte W ruhen in den Zellen', 'mi tb') + S.t(14, 24, 'Eingaben X', 'tb'), akt = 0;
    for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) { const pos = k + i - z.t; if (pos >= 0) s += S.c(X0 - 34 - pos * 40, Y0 + i * g + 38, 15, 'm', pos > 4 ? 'opacity="0"' : '') + (pos > 4 ? '' : S.t(X0 - 34 - pos * 40, Y0 + i * g + 43, X[k][i], 'mi tw tb')); } }
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = X0 + j * g, y = Y0 + i * g, v = b.x[i][j]; if (v !== null) akt++; s += S.r(x, y, 78, 78, v !== null ? 'it' : 'pa', `style="stroke:${v !== null ? 'var(--impl)' : 'var(--line)'};stroke-width:3"`) + S.t(x + 39, y + 24, v === null ? '× ' + W[i][j] : `${v} × ${W[i][j]}`, 'mi tb') + (v !== null ? S.t(x + 39, y + 54, b.p[i][j], 'mi tk') + S.t(x + 39, y + 70, 'Summe', 'mi ts') : ''); if (j < 2) s += S.pfeil(x + 79, y + 39, x + 91, y + 39, 'lm', 6); s += S.pfeil(x + 39, y + 79, x + 39, y + 91, 'ld', 6); }
    s += S.t(X0 + 138, Y0 + 3 * g + 14, 'fertige Teilsummen', 'mi ts') + S.t(560, 24, 'Ergebnis X · W', 'tb'); b.Y.forEach((q, k) => q.forEach((v, j) => s += S.r(540 + j * 44, 40 + k * 44, 41, 41, v === null ? 'pb' : 'd') + (v === null ? '' : S.t(560 + j * 44, 66 + k * 44, v, 'mi tn tb'))));
    $('.buehne', el).innerHTML = S.svg(690, 356, s, 'Systolisches Feld im Takt ' + z.t, 'breit'); const fertig = b.Y.flat().filter(v => v !== null).length;
    $('.aus', el).innerHTML = werte([['rechnende Zellen', akt + ' von 9'], ['fertige Ergebnisse', fertig + ' von 9'], ['Speicherzugriffe je Eingabe', '1'], ['Rechenschritte je Eingabe', '3']]) + `<p class="hinweis">Jede Eingabe wird einmal aus dem Speicher geholt und dann in jeder Spalte wiederverwendet. In Googles erster TPU ist das Feld 256 × 256 groß: Ein geholter Wert nimmt an 256 Rechnungen teil. Das spart vor allem die Energie für Speicherzugriffe.</p>`;
    $('[data-b=lauf]', el).textContent = uhr.an ? 'Anhalten' : 'Abspielen';
  }, { t: v => v + ' von ' + (B.length - 1) }, { w: () => { uhr.stop(); z.t = z.t >= B.length - 1 ? 0 : z.t + 1; r().value = z.t; }, lauf: () => uhr.um() });
});

lab('energie', 'Was kostet eine Rechnung, was ein Speicherzugriff?', 'Energie je Vorgang in einem 45-nm-Prozess nach Horowitz. Die absoluten Werte sind heute kleiner, das Verhältnis zwischen Rechnen und Datentransport hat sich eher verschärft.', el => {
  const R = [['8-Bit-Addition, ganzzahlig', .03, 'm'], ['32-Bit-Addition, ganzzahlig', .1, 'm'], ['8-Bit-Multiplikation', .2, 'm'], ['16-Bit-Gleitkomma-Multiplikation', 1.1, 'm'], ['32-Bit-Multiplikation, ganzzahlig', 3.1, 'm'], ['32-Bit-Gleitkomma-Multiplikation', 3.7, 'm'], ['64 Bit aus 8-KB-Cache', 10, 'i'], ['64 Bit aus 1-MB-Cache', 100, 'i'], ['64 Bit aus DRAM', 2000, 'v']], z = { s: 'log' };
  el.innerHTML += `<div class="steuer">${ctl.seg('s', 'Skala', [['log', 'logarithmisch'], ['lin', 'linear']], 'log')}</div><div class="buehne"></div><ul class="legende"><li><i class="m" style="background:var(--metal)"></i>Rechnen</li><li><i style="background:var(--impl)"></i>Zugriff auf dem Chip</li><li><i style="background:var(--metal2)"></i>Zugriff außerhalb des Chips</li></ul><p class="modell">Der DRAM-Wert ist die Mitte des angegebenen Bereichs von 1.300 bis 2.600 pJ.</p>`;
  binde(el, z, () => { const x = v => z.s === 'log' ? (Math.log10(v) + 2) / 5.4 * 370 : v / 2000 * 370; $('.buehne', el).innerHTML = S.svg(700, R.length * 32 + 8, R.map(([n, v, c], i) => S.t(240, i * 32 + 20, n, 'en') + S.r(250, i * 32 + 4, Math.max(1.5, x(v)), 22, c) + S.t(256 + x(v), i * 32 + 20, deMax(v, 2) + ' pJ', 'tb')).join(''), 'Energie je Vorgang', 'breit'); });
});

lab('gehaeuse', 'Wie Chips zusammengesetzt werden', 'Vier Bauweisen im Querschnitt. Je enger die Verbindungen liegen, desto mehr Daten fließen bei weniger Energie je Bit.', el => {
  const bump = (x, w, y, d, r, c = 'k') => { let s = ''; for (let a = x + d / 2; a < x + w; a += d) s += S.c(a, y, r, c); return s; }, sub = (y) => S.r(40, y, 620, 34, 'dt') + S.t(350, y + 22, 'Trägerplatte (Substrat)', 'mi') + bump(40, 620, y + 44, 36, 8, 'i');
  const F = {
    d2: ['Ein Chip', () => S.r(200, 120, 300, 44, 'm') + S.t(350, 147, 'monolithischer Chip', 'mi tw tb') + bump(200, 300, 172, 20, 6) + sub(180), 'Alles auf einem Stück Silizium', 'schnellste interne Leitungen', 'Größe durch das Belichtungsfeld von 26 × 33 mm und durch die Ausbeute begrenzt.'],
    mcm: ['Chiplets auf Substrat', () => [70, 270, 470].map((x, i) => S.r(x, 120, 160, 44, i === 1 ? 'v' : 'm') + S.t(x + 80, 147, i === 1 ? 'Ein-/Ausgabe' : 'Rechenkerne', 'mi tw tb') + bump(x, 160, 172, 20, 6)).join('') + S.p('M170 190V202H330V190M430 190V202H530V190', 'lp') + sub(180), 'Mehrere Chips auf einer Platte', 'günstig, Leitungen einige Millimeter lang', 'So baut AMD seit 2017 EPYC- und seit 2019 Ryzen-Prozessoren. Rechenkerne und Ein-/Ausgabe können aus verschiedenen Prozessen stammen.'],
    d25: ['2,5D mit Interposer', () => S.r(80, 150, 540, 22, 'it') + S.t(350, 166, 'Interposer aus Silizium mit feinen Leitungen', 'mi ts') + S.r(230, 92, 240, 44, 'm') + S.t(350, 119, 'GPU oder KI-Chip', 'mi tw tb') + bump(230, 240, 143, 9, 3) + [100, 490].map(x => [0, 1, 2, 3, 4].map(i => S.r(x, 112 - i * 17, 110, 15, i ? 'v' : 'k')).join('') + bump(x, 110, 143, 9, 3) + S.t(x + 55, 34, 'HBM-Stapel', 'mi tb')).join('') + bump(80, 540, 176, 18, 5) + sub(184), 'Nebeneinander auf einem Siliziumträger', 'Tausende Leitungen zum Speicher', 'HBM4 nutzt 2.048 Datenleitungen je Stapel. Das geht nur mit so feiner Verdrahtung.'],
    d3: ['3D gestapelt', () => S.r(200, 126, 300, 40, 'm') + S.t(350, 151, 'Rechenkerne', 'mi tw tb') + S.r(240, 84, 220, 36, 'i') + S.t(350, 107, 'zusätzlicher Cache', 'mi tn tb') + bump(240, 220, 123, 6, 2) + bump(200, 300, 173, 20, 6) + [222, 262, 434, 474].map(x => S.r(x, 126, 5, 40, 'bg')).join('') + S.t(516, 142, 'Durchkontaktierungen', 'ts') + S.t(516, 158, '(TSV)', 'ts') + sub(180), 'Chips übereinander', 'kürzeste Wege, dichteste Kontakte', 'Beim Hybrid-Bonding verbinden sich Kupferflächen direkt, ohne Lot. Die größte Schwierigkeit ist die Wärme der unteren Lage.']
  }, z = { f: 'd25' };
  el.innerHTML += `<div class="steuer">${ctl.seg('f', 'Bauweise', Object.entries(F).map(([k, v]) => [k, v[0]]), 'd25')}</div><div class="buehne"></div><div class="aus"></div>`;
  binde(el, z, () => { const f = F[z.f]; $('.buehne', el).innerHTML = S.svg(700, 244, f[1](), 'Querschnitt: ' + f[0], 'breit'); $('.aus', el).innerHTML = werte([['Prinzip', f[2]], ['Merkmal', f[3]]]) + `<p class="hinweis">${f[4]}</p>`; $$('dd', el).forEach(d => d.style.fontSize = '1.15rem'); });
});

lab('teilen', 'Ein großer Chip oder vier kleine?', 'Teile einen großen Entwurf in Chiplets auf. Jedes Teil braucht zusätzliche Fläche für die Verbindung, dafür steigt die Ausbeute.', el => {
  const z = { a: 777, d: .1, n: 4, o: 10 };
  el.innerHTML += `<div class="steuer">${ctl.regler('a', 'Fläche des großen Chips', 100, 850, 1, 777)}${ctl.regler('d', 'Defektdichte', .02, .4, .01, .1)}${ctl.regler('n', 'Zahl der Chiplets', 2, 12, 1, 4)}${ctl.regler('o', 'Mehrfläche für Verbindungen', 0, 30, 1, 10)}</div><div class="buehne"></div><div class="aus"></div>`;
  binde(el, z, () => {
    const Y = a => (1 + a * z.d / 100 / 3) ** -3, a2 = z.a * (1 + z.o / 100) / z.n, k1 = z.a / Y(z.a), k2 = z.n * a2 / Y(a2), mx = Math.max(k1, k2), w = v => v / mx * 430; let s = '';
    [['ein großer Chip', z.a, k1], [z.n + ' Chiplets', a2 * z.n, k2]].forEach(([n, a, k], i) => { const y = 12 + i * 58; s += S.t(150, y + 28, n, 'en tb') + S.r(160, y, w(k), 44, 'pt') + S.r(160, y, w(a), 44, 'm') + S.t(168, y + 27, de(a) + ' mm² Nutzfläche', w(a) > 150 ? 'tw tb' : 'tb') + (w(k) - w(a) > 80 ? S.t(166 + w(a), y + 27, 'Ausschuss', 'ts') : '') + S.t(166 + w(k), y + 27, de(k) + ' mm²', 'tb'); });
    $('.buehne', el).innerHTML = S.svg(700, 124, s, 'Verbrauchte Waferfläche je gutem Produkt', 'breit');
    $('.aus', el).innerHTML = werte([['Ausbeute großer Chip', de(Y(z.a) * 100) + ' %'], ['Ausbeute je Chiplet', de(Y(a2) * 100) + ' %'], ['Siliziumbedarf mit Chiplets', de(k2 / k1 * 100) + ' %']]) + `<p class="hinweis">${k2 < k1 ? 'Aufteilen lohnt sich hier: Ein Defekt zerstört nur ein kleines Teil statt des ganzen Chips.' : 'Hier überwiegt die Mehrfläche. Aufteilen lohnt sich erst bei größeren Chips oder schlechterer Ausbeute.'}</p><p class="modell">Balken: verbrauchte Waferfläche je funktionierendem Produkt, negativ binomiales Modell mit α = 3, ohne Kosten für Gehäuse und Test. AMD nannte 2017 für vier Chips mit zusammen 852 mm² statt eines gedachten Chips mit 777 mm² rund 59 % der Kosten.</p>`;
  }, { a: v => de(v) + ' mm²', d: v => de(v, 2) + ' je cm²', n: v => v, o: v => v + ' %' });
});
