/* Labore: Platzierung, Hamming-Code, Ein-/Ausgabe, Takt und Energie */
const PLATZ = {
  /* Netzliste mit vier dicht verbundenen Gruppen und wenigen Querverbindungen */
  netz() { const r = zufall(42), n = 48, N = []; for (let g = 0; g < 4; g++) for (let i = 0; i < 12; i++) for (let k = 0; k < 2; k++) { const j = r() * 12 | 0; if (j !== i) N.push([g * 12 + i, g * 12 + j]); } for (let k = 0; k < 14; k++) { const a = r() * n | 0, b = r() * n | 0; if (a !== b) N.push([a, b]); } return N; },
  neu(seed) { const r = zufall(seed), P = Array.from({ length: 64 }, (_, i) => i < 48 ? i : -1); for (let i = 63; i > 0; i--) { const j = r() * (i + 1) | 0;[P[i], P[j]] = [P[j], P[i]]; } const ort = Array(48); P.forEach((z, i) => { if (z >= 0) ort[z] = i; }); return { P, ort, r, T: 6, n: 0 }; },
  dist: (a, b) => Math.abs(a % 8 - b % 8) + Math.abs((a >> 3) - (b >> 3)),
  laenge(s, N) { return N.reduce((q, [a, b]) => q + PLATZ.dist(s.ort[a], s.ort[b]), 0); },
  zuege(s, N, je, anzahl, heiss) {
    for (let k = 0; k < anzahl; k++) {
      const i = s.r() * 64 | 0, j = s.r() * 64 | 0, a = s.P[i], b = s.P[j]; s.n++; if (i === j || (a < 0 && b < 0)) continue;
      const teil = new Set([...(a >= 0 ? je[a] : []), ...(b >= 0 ? je[b] : [])]), sum = () => { let q = 0; for (const e of teil) q += PLATZ.dist(s.ort[N[e][0]], s.ort[N[e][1]]); return q; };
      const vor = sum(); s.P[i] = b; s.P[j] = a; if (a >= 0) s.ort[a] = j; if (b >= 0) s.ort[b] = i; const d = sum() - vor;
      if (d > 0 && !(heiss && s.r() < Math.exp(-d / s.T))) { s.P[i] = a; s.P[j] = b; if (a >= 0) s.ort[a] = i; if (b >= 0) s.ort[b] = j; }
    } s.T = Math.max(.05, s.T * .968);
  }
};
lab('platzieren', 'Zellen platzieren wie eine Entwurfssoftware', '48 Zellen sollen so auf dem Raster liegen, dass die Leitungen möglichst kurz werden. Vergleiche ein gieriges Verfahren mit simuliertem Ausglühen.', el => {
  const N = PLATZ.netz(), je = Array.from({ length: 48 }, () => []); N.forEach(([a, b], i) => { je[a].push(i); je[b].push(i); }); let seed = 5, s = PLATZ.neu(seed); const start = PLATZ.laenge(s, N); let V, startL = start; const vorlauf = () => { const q = PLATZ.neu(seed), L = [PLATZ.laenge(q, N)]; for (let i = 0; i < 159; i++) { PLATZ.zuege(q, N, je, 300, false); L.push(PLATZ.laenge(q, N)); } V = { heiss: [], gier: L }; }; vorlauf(); const z = { v: 'heiss' };
  el.innerHTML += `<div class="steuer">${ctl.seg('v', 'Verfahren', [['heiss', 'Ausglühen'], ['gier', 'nur Verbesserungen']], 'heiss')}<div class="reihe">${ctl.knopf('los', 'Optimieren')}${ctl.knopf('neu', 'Andere Startanordnung', 1)}</div></div><div class="zwei"><div class="buehne a"></div><div><div class="buehne b"></div><div class="aus"></div></div></div>`;
  const F = ['m', 'i', 'v', 'd']; const mal = () => {
    const g = 44, q = i => [22 + (i % 8) * g + 14, 22 + (i >> 3) * g + 14]; let l = '', b = ''; N.forEach(([a, c]) => { const [x1, y1] = q(s.ort[a]), [x2, y2] = q(s.ort[c]); l += S.l(x1, y1, x2, y2, 'l2', 'opacity=".55"'); }); s.P.forEach((c, i) => { const [x, y] = q(i); b += c < 0 ? S.r(x - 13, y - 13, 26, 26, 'no', 'style="stroke:var(--line)"') : S.r(x - 14, y - 14, 28, 28, F[c / 12 | 0], 'style="stroke:var(--bg);stroke-width:2"') + S.t(x, y + 5, 'ABCD'[c / 12 | 0], 'mi tb ' + ('iv'.includes(F[c / 12 | 0]) && F[c / 12 | 0] === 'i' || F[c / 12 | 0] === 'd' ? 'tn' : 'tw')); });
    $('.a', el).innerHTML = S.svg(372, 372, l + b, 'Raster mit platzierten Zellen und Verbindungen');
    const mx = Math.max(startL, ...V.heiss, ...V.gier) * 1.05, x = i => 44 + i / 160 * 300, y = v => 170 - v / mx * 150; let k = ''; [0, 100, 200, 300, 400].filter(v => v < mx).forEach(v => k += S.l(44, y(v), 344, y(v), 'lh') + S.t(38, y(v) + 4, v, 'ts en'));
    [['heiss', 'lm', 'Ausglühen'], ['gier', 'li', 'gierig']].forEach(([n, c, t]) => { if (V[n].length > 1) { k += S.p(V[n].map((v, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1)).join(''), c); } }); k += S.t(44, 14, 'Leitungslänge', 'ts') + S.t(344, 188, 'Zeit', 'ts en') + S.l(210, 10, 230, 10, 'lm') + S.t(235, 14, 'Ausglühen', 'ts') + S.l(300, 10, 315, 10, 'li') + S.t(319, 14, 'gierig', 'ts');
    $('.b', el).innerHTML = S.svg(360, 194, k, 'Verlauf der Leitungslänge');
    const j = PLATZ.laenge(s, N), e = n => V[n].length > 1 ? V[n].at(-1) : '–'; $('.aus', el).innerHTML = werte([['Leitungslänge jetzt', j], ['am Anfang', startL], ['Ausglühen, Endstand', e('heiss')], ['gierig, Endstand', e('gier')]]) + `<p class="hinweis">${V.heiss.length > 150 && V.gier.length > 150 ? (V.heiss.at(-1) < V.gier.at(-1) ? 'Das Ausglühen gewinnt: Es nimmt anfangs auch Verschlechterungen in Kauf und entkommt so Sackgassen.' : 'Diesmal liegt das gierige Verfahren vorn oder gleichauf. Probiere andere Startanordnungen, im Mittel gewinnt das Ausglühen.') : 'Jeder Buchstabe steht für eine Gruppe eng verbundener Zellen. Gute Lösungen bringen gleiche Buchstaben zusammen. Das gierige Verfahren ist im Hintergrund schon gelaufen (gelbe Kurve). Starte das Ausglühen und vergleiche.'}</p>`;
    $('[data-b=los]', el).textContent = uhr.an ? 'Anhalten' : 'Optimieren';
  };
  const uhr = takt(el, 40, () => { PLATZ.zuege(s, N, je, 300, z.v === 'heiss'); V[z.v].push(PLATZ.laenge(s, N)); const w = V[z.v].length < 160; mal(); if (!w) setTimeout(mal, 60); return w; });
  binde(el, z, mal, {}, { los: () => { if (uhr.an) return uhr.um(); s = PLATZ.neu(seed); V[z.v] = [PLATZ.laenge(s, N)]; uhr.um(); }, neu: () => { uhr.stop(); s = PLATZ.neu(++seed); startL = PLATZ.laenge(s, N); vorlauf(); } });
  el.addEventListener('click', e => { if (e.target.closest('[data-seg]') && uhr.an) uhr.um(); });
});

const HAM = {
  kod(d) { const [a, b, c, e] = d, p1 = a ^ b ^ e, p2 = a ^ c ^ e, p4 = b ^ c ^ e, w = [0, p1, p2, a, p4, b, c, e]; w[0] = w.slice(1).reduce((x, y) => x ^ y, 0); return w; },
  pruef(w) { const s1 = w[1] ^ w[3] ^ w[5] ^ w[7], s2 = w[2] ^ w[3] ^ w[6] ^ w[7], s4 = w[4] ^ w[5] ^ w[6] ^ w[7], pos = s1 + 2 * s2 + 4 * s4, g = w.reduce((x, y) => x ^ y, 0); return { s1, s2, s4, pos, g, art: !pos && !g ? 'ok' : g ? 'eins' : 'zwei', stelle: g ? pos : -1 }; }
};
lab('hamming', 'Ein Bit kippt, und der Speicher merkt es', 'Vier Datenbits bekommen vier Prüfbits. Lege die Daten fest und lass dann Bits kippen, indem du unten auf das gespeicherte Wort tippst.', el => {
  const z = { d: [1, 0, 1, 1], f: [0, 0, 0, 0, 0, 1, 0, 0] }, NAM = ['P', 'p1', 'p2', 'd1', 'p3', 'd2', 'd3', 'd4'];
  el.innerHTML += `<div class="zwei" style="margin-top:14px"><div class="buehne a"></div><div><h4 style="margin-top:0">Daten</h4><div class="d"></div><h4>Gespeichertes Wort, antippen zum Kippen</h4><div class="w"></div><div class="aus"></div><p style="margin-top:12px">${ctl.knopf('null', 'Alle Fehler entfernen', 1)}</p></div></div>`;
  const los = binde(el, z, () => {
    const gut = HAM.kod(z.d), w = gut.map((v, i) => v ^ z.f[i]), p = HAM.pruef(w), nf = z.f.reduce((a, b) => a + b, 0), kr = [[150, 135, p.s1, 'm'], [250, 135, p.s2, 'v'], [200, 215, p.s4, 'i']]; let s = '';
    kr.forEach(([x, y, f, c]) => s += S.c(x, y, 92, f ? 'pt' : 'no', `style="stroke:var(--${{ m: 'metal', v: 'metal2', i: 'impl' }[c]});stroke-width:${f ? 6 : 3};${f ? 'fill-opacity:.7' : ''}"`));
    const O = { 1: [98, 118], 2: [302, 118], 4: [200, 278], 3: [200, 100], 5: [146, 192], 6: [254, 192], 7: [200, 160], 0: [352, 262] }; for (const i in O) { const [x, y] = O[i], k = p.art === 'eins' && p.stelle === +i; s += S.c(x, y, 19, k ? 'p' : z.f[i] ? 'i' : 'bg', 'style="stroke:var(--ink);stroke-width:2"') + S.t(x, y + 6, w[i], 'mi tb ' + (k ? 'tw' : z.f[i] ? 'tn' : '')) + S.t(x, y - 24, NAM[i], 'mi ts'); }
    s += S.t(352, 298, 'Gesamt-', 'mi ts') + S.t(352, 314, 'parität', 'mi ts'); $('.a', el).innerHTML = S.svg(400, 322, s, 'Drei Prüfgruppen als überlappende Kreise');
    const kn = (v, k, i, n, an) => `<button type="button" data-${k}="${i}" class="${v ? 'an' : ''}" style="${an ? 'outline:4px solid var(--impl);outline-offset:-2px' : ''}" aria-label="${n}: ${v}">${v}</button>`, foc = document.activeElement?.dataset, fk = foc && (foc.d !== undefined ? `[data-d="${foc.d}"]` : foc.w !== undefined ? `[data-w="${foc.w}"]` : '');
    $('.d', el).innerHTML = `<div class="bits">${z.d.map((v, i) => kn(v, 'd', i, 'Datenbit ' + (i + 1))).join('')}</div>`; $('.w', el).innerHTML = `<div class="bits">${[1, 2, 3, 4, 5, 6, 7, 0].map(i => kn(w[i], 'w', i, NAM[i], z.f[i])).join('')}</div>`; if (fk && el.contains(document.activeElement) === false) $(fk, el)?.focus();
    $('.aus', el).innerHTML = werte([['verletzte Prüfgruppen', p.s1 + p.s2 + p.s4], ['Gesamtparität', p.g ? 'verletzt' : 'stimmt'], ['Urteil', { ok: 'fehlerfrei', eins: p.stelle ? 'Bit ' + NAM[p.stelle] + ' korrigiert' : 'Bit P korrigiert', zwei: 'zwei Fehler erkannt' }[p.art]]]) + `<p class="hinweis">${nf > 2 ? 'Mehr als zwei Fehler überfordern diesen Code. Er kann dann falsch korrigieren oder sogar „fehlerfrei“ melden.' : { ok: 'In jedem Kreis ist die Zahl der Einsen gerade. Alles in Ordnung.', eins: 'Das Muster der verletzten Kreise zeigt genau auf ein Bit. Der Speicher dreht es zurück, das Programm merkt nichts davon.', zwei: 'Mindestens ein Kreis ist verletzt, die Gesamtzahl der Einsen aber gerade. Das passiert nur bei zwei Fehlern. Korrigieren geht nicht mehr, aber der Rechner kann das Programm anhalten, statt falsch weiterzurechnen.' }[p.art]}</p>`;
  }, {}, { null: () => z.f.fill(0) });
  el.addEventListener('click', e => { const d = e.target.closest('[data-d]'), w = e.target.closest('[data-w]'); if (d) z.d[+d.dataset.d] ^= 1; if (w) z.f[+w.dataset.w] ^= 1; if (d || w) los(); });
});

lab('ea', 'Wer trägt die Daten?', 'Ein Gerät liefert Daten an. Vergleiche, wie viel Rechenzeit eines Kerns drei Verfahren dafür verbrauchen.', el => {
  const z = { r: 8, u: 2 };
  el.innerHTML += `<div class="steuer">${ctl.regler('r', 'Datenrate des Geräts', 3, 10, .1, 8)}${ctl.regler('u', 'Kosten je Unterbrechung', .5, 10, .5, 2)}</div><div class="buehne"></div><div class="aus"></div>`;
  binde(el, z, () => {
    const R = 10 ** z.r, k = z.u * 1e-6, V = [['Abfragen', 1, 'Der Kern fragt ununterbrochen nach. Er ist immer voll beschäftigt.'], ['Unterbrechung je Paket', R / 1500 * (k + 1500 / 1e10), 'Eine Unterbrechung je 1.500 Byte, der Kern kopiert selbst.'], ['DMA', R / 65536 * k, 'Das Gerät schreibt selbst in den Speicher und meldet sich alle 64 KB.']]; let s = S.t(196, 16, 'Zeitleiste eines Kerns, rot: mit Ein-/Ausgabe beschäftigt', 'ts');
    V.forEach(([n, a], i) => { const y = 26 + i * 50, f = Math.min(1, a), T = 24; s += S.t(186, y + 23, n, 'en tb') + S.r(196, y, 420, 34, 'pb'); if (f >= .995) s += S.r(196, y, 420, 34, 'p'); else for (let t = 0; t < T; t++) s += S.r(196 + t * 420 / T, y, Math.max(.6, 420 / T * f), 34, 'p'); s += S.t(624, y + 23, a > 1 ? 'überlastet' : a < .0001 ? '< 0,01 %' : deMax(a * 100, a < .01 ? 2 : a < .1 ? 1 : 0) + ' %', 'tb'); });
    $('.buehne', el).innerHTML = S.svg(710, 180, s, 'Auslastung eines Kerns bei drei Verfahren', 'breit'); const best = V[2][1] < .5;
    $('.aus', el).innerHTML = `<ul class="hinweis" style="padding-left:1.2em">${V.map(v => `<li><b>${v[0]}:</b> ${v[2]}</li>`).join('')}</ul><p class="hinweis">${R < 2e5 ? 'Bei langsamen Geräten wie einer Tastatur sind Unterbrechungen ideal. Die Kosten fallen nicht ins Gewicht.' : V[1][1] > 1 ? 'Hier bricht die paketweise Unterbrechung zusammen: Der Kern ist nur noch mit Unterbrechungen beschäftigt und kommt nicht mehr dazu, die Daten zu verarbeiten. Netzwerktreiber schalten bei hoher Last deshalb auf Sammelabfrage um.' : 'Je schneller das Gerät, desto mehr lohnt es sich, den Kern aus dem Transport herauszuhalten.'}</p><p class="modell">Rechenannahme: Kopieren mit 10 GB/s durch den Kern, DMA-Meldung je 64 KB. Speicherbandbreite und Cacheeffekte sind nicht berücksichtigt.</p>`;
  }, { r: v => si(10 ** v, 'B/s', 2), u: v => deMax(v, 1) + ' µs' });
});

lab('dvfs', 'Schnell fertig oder sparsam unterwegs?', 'Dieselbe Aufgabe läuft auf einem großen oder kleinen Kern mit wählbarem Takt. Gesucht ist der Punkt mit dem geringsten Energiebedarf.', el => {
  const K = { g: { n: 'großer Kern', w: 'große Kern', c: 'lm', fc: 'm', lo: 1, hi: 5, V: f => .6 + .175 * (f - 1), k: 2.6, l: .8, ipc: 1 }, k: { n: 'kleiner Kern', w: 'kleine Kern', c: 'li', fc: 'i', lo: .6, hi: 3, V: f => .55 + .15 * (f - .6), k: .45, l: .15, ipc: .5 } }, z = { k: 'g', f: 50, b: .3 };
  const P = (K, f, b) => K.k * K.V(f) ** 2 * f + K.l * K.V(f) + b, E = (K, f, b) => P(K, f, b) * 10 / (f * K.ipc);
  el.innerHTML += `<div class="steuer">${ctl.seg('k', 'Kern', [['g', 'großer Kern'], ['k', 'kleiner Kern']], 'g')}${ctl.regler('f', 'Takt', 0, 100, 1, 50)}${ctl.regler('b', 'Grundverbrauch des Geräts', 0, 6, .1, .3)}</div><div class="buehne"></div><div class="aus"></div>`;
  const F = (q, z) => q.lo + (q.hi - q.lo) * z.f / 100;
  binde(el, z, () => {
    const X = 60, W = 590, H = 230, mx = 60, x = p => X + p / 5.2 * W, y = e => 20 + H - Math.min(e, mx) / mx * H; let s = ''; for (let e = 0; e <= 60; e += 20) s += S.l(X, y(e), X + W, y(e), 'lh') + S.t(X - 8, y(e) + 4, e + ' J', 'ts en'); for (let p = 1; p <= 5; p++) s += S.t(x(p), H + 40, p + ' ×', 'ts mi'); s += S.t(X + W, H + 58, 'Tempo', 'ts en');
    let best = null; for (const n in K) { const q = K[n]; let d = '', mi = [1e9]; for (let i = 0; i <= 100; i++) { const f = q.lo + (q.hi - q.lo) * i / 100, e = E(q, f, z.b); d += (i ? 'L' : 'M') + x(f * q.ipc).toFixed(1) + ' ' + y(e).toFixed(1); if (e < mi[0]) mi = [e, f]; } if (!best || mi[0] < best[0]) best = [...mi, n]; s += S.p(d, q.c) + S.c(x(mi[1] * q.ipc), y(mi[0]), 5, 'bg', 'style="stroke:var(--ink);stroke-width:2.5"') + S.t(x(q.hi * q.ipc) + (n === 'g' ? -6 : 8), y(E(q, q.hi, z.b)) + (n === 'g' ? -12 : 5), q.n, n === 'g' ? 'en tb' : 'tb'); }
    const q = K[z.k], f = F(q, z), e = E(q, f, z.b); s += S.c(x(f * q.ipc), y(e), 8, q.fc, 'style="stroke:var(--bg);stroke-width:2"') + S.t(X, 14, 'Energie für die Aufgabe, Ringe: sparsamster Takt', 'ts');
    $('.buehne', el).innerHTML = S.svg(680, 296, s, 'Energie über Tempo für zwei Kerntypen', 'breit');
    $('.aus', el).innerHTML = werte([['Spannung', de(q.V(f), 2) + ' V'], ['Leistung', de(P(q, f, z.b), 1) + ' W'], ['Dauer', de(10 / (f * q.ipc), 1) + ' s'], ['Energie', de(e, 1) + ' J']]) + `<p class="hinweis">Am sparsamsten ist gerade der ${K[best[2]].w} bei ${de(best[1], 1)} GHz mit ${de(best[0], 1)} J. ${z.b > 2 ? 'Ein hoher Grundverbrauch belohnt Tempo: Wer schnell fertig ist, kann alles abschalten.' : 'Bei kleinem Grundverbrauch lohnt sich Langsamkeit, weil mit dem Takt auch die Spannung sinkt. Erhöhe den Grundverbrauch und beobachte, wie sich die Ringe nach rechts verschieben.'}</p><p class="modell">Modell mit angenommenen, aber typischen Werten: Leistung aus Kapazität × Spannung² × Takt plus Leckstrom plus Grundverbrauch, der nur während der Rechnung anfällt. Der kleine Kern schafft je Takt halb so viel.</p>`;
  }, { f: (v, q) => de(F(K[q.k], q), 1) + ' GHz', b: v => de(v, 1) + ' W' });
});
