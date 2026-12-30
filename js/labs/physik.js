/* Labore: Dotierung, pn-Übergang, MOSFET, Skalierung, Transistorformen */
lab('dotierung', 'Silizium leitfähig machen', 'Ein reiner Siliziumkristall leitet bei Raumtemperatur kaum. Tausche ein Atom aus oder ändere die Temperatur und beobachte, welche Ladungsträger frei werden.', el => {
  const z = { typ: 'rein', T: 300, N: 16 };
  el.innerHTML += `<div class="steuer">${ctl.seg('typ', 'Dotierung', [['rein', 'rein'], ['n', 'Phosphor (n)'], ['p', 'Bor (p)']], 'rein')}${ctl.regler('T', 'Temperatur', 250, 500, 5, 300)}${ctl.regler('N', 'Dotierung', 14, 19, .5, 16)}</div><div class="buehne"></div><div class="aus"></div>`;
  binde(el, z, () => {
    const kT = 8.617e-5 * z.T, Eg = 1.17 - 4.73e-4 * z.T ** 2 / (z.T + 636);
    const ni300 = 1.0e10, Eg300 = 1.17 - 4.73e-4 * 9e4 / 936;
    const ni = ni300 * (z.T / 300) ** 1.5 * Math.exp(-Eg / (2 * kT) + Eg300 / (2 * 8.617e-5 * 300));
    const N = z.typ === 'rein' ? 0 : 10 ** z.N, maj = N / 2 + Math.sqrt(N * N / 4 + ni * ni), mino = ni * ni / maj;
    const n = z.typ === 'p' ? mino : maj, p = z.typ === 'p' ? maj : mino;
    const mun = 1400 / (1 + (N / 1e17) ** .7) + 60, mup = 450 / (1 + (N / 2e17) ** .7) + 45, sig = 1.602e-19 * (n * mun + p * mup);
    let s = ''; const D = 78, dot = [2, 1];
    for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const x = 45 + i * D, y = 40 + j * 66; if (i < 5) s += S.l(x + 19, y - 4, x + D - 19, y - 4, 'l2') + S.l(x + 19, y + 4, x + D - 19, y + 4, 'l2'); if (j < 3) s += S.l(x - 4, y + 19, x - 4, y + 47, 'l2') + S.l(x + 4, y + 19, x + 4, y + 47, 'l2'); }
    for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const x = 45 + i * D, y = 40 + j * 66, f = z.typ !== 'rein' && ((i === dot[0] && j === dot[1]) || (i === 4 && j === 2)); s += S.c(x, y, 18, f ? (z.typ === 'n' ? 'i' : 'v') : 'dt', 'style="stroke:var(--ink);stroke-width:1.5"') + S.t(x, y + 5, f ? (z.typ === 'n' ? 'P' : 'B') : 'Si', 'mi tb ' + (f ? (z.typ === 'n' ? 'tn' : 'tw') : '')); }
    const el1 = (x, y) => S.c(x, y, 9, 'm') + S.t(x, y + 5, '−', 'mi tw tb'), lo = (x, y) => S.c(x, y, 9, 'bg', 'style="stroke:var(--poly);stroke-width:3"') + S.t(x, y + 5, '+', 'mi tb');
    if (z.typ === 'n') s += el1(236, 78) + el1(388, 205); if (z.typ === 'p') s += lo(162, 106) + lo(396, 172);
    const paare = clamp(Math.round((Math.log10(ni) - 9.6) * 1.6), 0, 6), PP = [[84, 72], [318, 140], [124, 206], [434, 74], [280, 238], [200, 204]];
    for (let i = 0; i < paare; i++) s += el1(PP[i][0], PP[i][1]) + lo(PP[i][0] + 24, PP[i][1]);
    const X = 510, yL = 60, yV = 210; s += S.t(X + 90, 22, 'Energiebänder', 'mi tb') + S.r(X, yL - 26, 180, 26, 'mt') + S.r(X, yV, 180, 26, 'pt') + S.t(X + 90, yL - 8, 'Leitungsband', 'mi') + S.t(X + 90, yV + 18, 'Valenzband', 'mi') + S.pfeil(X + 26, yV - 3, X + 26, yL + 4, 'l2') + S.t(X + 34, 140, deMax(Eg, 2) + ' eV Lücke', 'ts');
    if (z.typ === 'n') s += S.l(X + 100, yL + 14, X + 180, yL + 14, 'li dash') + S.t(X + 180, yL + 32, 'Donator', 'ts en'); if (z.typ === 'p') s += S.l(X + 100, yV - 14, X + 180, yV - 14, 'lv dash') + S.t(X + 180, yV - 22, 'Akzeptor', 'ts en');
    $('.buehne', el).innerHTML = S.svg(710, 268, s, 'Siliziumgitter und Bändermodell', 'breit');
    $('.aus', el).innerHTML = werte([['freie Elektronen', sci(n) + ' /cm³'], ['Löcher', sci(p) + ' /cm³'], ['Leitfähigkeit', sci(sig) + ' S/cm'], ['gegenüber reinem Si bei 300 K', '× ' + (sig / 3.13e-6 > 1000 ? sci(sig / 3.13e-6, 0) : de(sig / 3.13e-6, 1))]]) +
      `<p class="hinweis">${z.typ === 'rein' ? 'Nur Wärme reißt Elektronen aus Bindungen. Jedes Elektron hinterlässt ein Loch, beide kommen immer paarweise vor.' : z.typ === 'n' ? 'Phosphor hat fünf Außenelektronen, für die Bindungen braucht das Gitter vier. Das fünfte ist schon bei Raumtemperatur frei.' : 'Bor hat nur drei Außenelektronen. In der offenen Bindung kann ein Nachbarelektron nachrücken, die Lücke wandert wie eine positive Ladung.'} Zum Vergleich: Ein Kubikzentimeter Silizium enthält rund 5 · 10²² Atome.</p><p class="modell">Modell: vollständige Ionisation, Bandlücke nach Varshni, vereinfachte Beweglichkeit. Die Zahl der gezeichneten Ladungsträger ist symbolisch.</p>`;
  }, { T: v => v + ' K (' + (v - 273) + ' °C)', N: (v, q) => q.typ === 'rein' ? 'nur mit Dotierung' : sci(10 ** v, 1) + ' /cm³' });
});

lab('pn', 'Der pn-Übergang als Ventil', 'Verschiebe die Spannung zwischen p- und n‑Seite. In Durchlassrichtung schrumpft die Sperrschicht, in Sperrrichtung wächst sie.', el => {
  const z = { V: 0, N: 17 };
  el.innerHTML += `<div class="steuer">${ctl.regler('V', 'Spannung an der p‑Seite', -3, .75, .01, 0)}${ctl.regler('N', 'Dotierung beider Seiten', 15, 18, .25, 17)}</div><div class="buehne"></div><div class="aus"></div>`;
  binde(el, z, () => {
    const N = 10 ** z.N, Vt = .02585, Vbi = Vt * Math.log(N * N / 1e20), eps = 11.7 * 8.854e-14, q = 1.602e-19;
    const W = Math.sqrt(2 * eps * Math.max(.02, Vbi - z.V) / q * (2 / N)) * 1e7; // nm
    const I = 1e-14 * (Math.exp(z.V / Vt) - 1), w = clamp(W / 3.2 * (z.N < 16 ? .22 : z.N < 17 ? .45 : 1), 8, 250), mx = 350, r = zufall(3);
    let s = S.r(20, 40, 660, 130, 'pt') + S.r(mx, 40, 330, 130, 'mt') + S.r(mx - w / 2, 40, w, 130, 'pb') + S.l(mx, 40, mx, 170, 'l2 dash');
    for (let i = 0; i < 24; i++) for (let j = 0; j < 4; j++) { const x = 34 + i * 27.4, y = 56 + j * 27 + (i % 2) * 9; if (Math.abs(x - mx) < w / 2) s += S.t(x, y + 5, x > mx ? '+' : '−', 'mi tb'); } for (let i = 0; i < 84; i++) { const l = i % 2, x = l ? mx + 14 + r() * 305 : 30 + r() * 305, y = 50 + r() * 110; if (Math.abs(x - mx) > w / 2 + 8) s += l ? S.c(x, y, 5, 'm') : S.c(x, y, 5, 'bg', 'style="stroke:var(--poly);stroke-width:2.5"'); }
    s += S.t(110, 28, 'p‑Gebiet: Löcher', 'mi tb') + S.t(590, 28, 'n‑Gebiet: Elektronen', 'mi tb') + S.t(mx, 192, 'Sperrschicht ' + deMax(W, W < 100 ? 1 : 0) + ' nm', 'mi tb');
    if (z.V > .5) s += S.pfeil(250, 214, 450, 214, 'lm') + S.t(mx, 232, 'Strom fließt', 'mi ts'); else s += S.t(mx, 218, 'es fließt praktisch kein Strom', 'mi ts');
    const X = 20, Y = 250, B = 660, H = 150, x = v => X + 60 + (v + 3) / 3.75 * (B - 80), y = i => Y + H - 14 - clamp(i, -.02, 1) * (H - 30); s += S.l(X + 60, y(0), X + B - 20, y(0), 'l2') + S.l(x(0), Y, x(0), Y + H, 'lh');
    let d = ''; for (let v = -3; v <= .751; v += .01) { const i = 1e-14 * (Math.exp(v / Vt) - 1) / .04; d += (d ? 'L' : 'M') + x(v).toFixed(1) + ' ' + y(i).toFixed(1); if (i > 1) break; }
    s += S.p(d, 'lm') + S.c(x(z.V), y(I / .04), 7, 'p', 'style="stroke:var(--bg);stroke-width:2"') + S.t(X + 52, Y + 14, 'Strom', 'ts en') + [-3, -2, -1, 0].map(v => S.t(x(v), Y + H + 6, v + ' V', 'ts mi')).join('') + S.t(x(.7), Y + H + 6, '0,7 V', 'ts mi');
    $('.buehne', el).innerHTML = S.svg(700, 412, s, 'pn-Übergang mit Sperrschicht und Diodenkennlinie', 'breit');
    $('.aus', el).innerHTML = werte([['Diffusionsspannung', de(Vbi, 2) + ' V'], ['Sperrschichtweite', deMax(W, 1) + ' nm'], ['Diodenstrom', si(I, 'A')]]) + '<p class="modell">Modell: abrupter, symmetrischer Übergang, Shockley-Gleichung mit einem Sättigungsstrom von 10⁻¹⁴ A, 300 K. Die gezeichnete Breite ist je nach Dotierung unterschiedlich gestaucht. Plus und Minus sind ortsfeste Fremdatome, Punkte und Ringe bewegliche Ladungsträger.</p>';
  }, { V: v => de(v, 2) + ' V', N: v => sci(10 ** v, 1) + ' /cm³' });
});

lab('mosfet', 'Transistor zum Ausprobieren', 'Zwei Spannungen bestimmen alles: Die Gate-Spannung baut den leitenden Kanal auf, die Drain-Spannung zieht Strom hindurch.', el => {
  const z = { g: .8, d: .6, sk: 'lin' }, VT = .4, n = 1.25, Ut = .02585, K = 2.4e-3;
  const I = (g, d) => 2 * n * K * Ut * Ut * (Math.log1p(Math.exp((g - VT) / (2 * n * Ut))) ** 2 - Math.log1p(Math.exp((g - VT - n * d) / (2 * n * Ut))) ** 2) * (1 + .06 * d);
  el.innerHTML += `<div class="steuer">${ctl.regler('g', 'Gate-Spannung', 0, 1.2, .01, .8)}${ctl.regler('d', 'Drain-Spannung', 0, 1.2, .01, .6)}</div><div class="zwei"><div class="buehne a"></div><div><div class="buehne b"></div>${ctl.seg('sk', 'Kennlinie', [['lin', 'Ausgangskennlinien'], ['log', 'Schaltverhalten (log)']], 'lin')}</div></div><div class="aus"></div>`;
  binde(el, z, () => {
    const ov = z.g - VT, id = I(z.g, z.d), sat = z.d > ov / n, zu = ov <= 0;
    const t = zu ? 0 : clamp(ov / .8, .08, 1) * 20, e = zu ? 0 : sat ? 0 : t * (1 - z.d * n / Math.max(ov, .001) * .9), ab = sat ? clamp(1 - (z.d - ov / n) * .18, .78, 1) : 1;
    let s = S.r(10, 150, 480, 150, 'pt') + S.t(250, 282, 'p‑Silizium', 'mi') + S.p('M40 150h130v52a16 16 0 0 1-16 16H56a16 16 0 0 1-16-16z', 'd') + S.p('M330 150h130v52a16 16 0 0 1-16 16H346a16 16 0 0 1-16-16z', 'd') + S.t(105, 192, 'Source n⁺', 'mi tb tn') + S.t(395, 192, 'Drain n⁺', 'mi tb tn');
    s += S.r(170, 138, 160, 12, 'i') + S.r(170, 84, 160, 54, 'p') + S.t(250, 117, 'Gate', 'mi tw tb') + S.r(70, 110, 60, 40, 'm') + S.r(370, 110, 60, 40, 'm');
    s += S.l(250, 84, 250, 54, 'lp') + S.l(100, 110, 100, 54, 'lm') + S.l(400, 110, 400, 54, 'lm') + S.t(250, 42, de(z.g, 2) + ' V', 'mi tb') + S.t(100, 42, '0 V', 'mi tb') + S.t(400, 42, de(z.d, 2) + ' V', 'mi tb');
    if (t) { s += `<polygon points="170,150 ${170 + 160 * ab},150 ${170 + 160 * ab},${150 + e} 170,${150 + t}" class="d"/>`; const m = clamp(Math.round(id / 2e-4 * 5) + 1, 1, 7); if (z.d > .01) for (let i = 0; i < m; i++) { const x = 178 + (i + .5) * 150 / m; s += S.c(x, 156 + (i % 2) * 5, 4, 'm') + S.pfeil(x + 5, 156 + (i % 2) * 5, x + 17, 156 + (i % 2) * 5, 'l2', 5); } s += S.t(250, 192, sat ? 'Kanal vor dem Drain abgeschnürt' : 'durchgehender Kanal', 'mi ts'); }
    else s += S.t(250, 176, 'kein Kanal', 'mi ts');
    s += S.t(340, 144, '', 'ts') + S.t(160, 143, 'Oxid', 'ts en');
    $('.a', el).innerHTML = S.svg(500, 306, s, 'Querschnitt eines n‑Kanal-MOSFET', 'mittel');
    const X = 58, Y = 16, B = 420, H = 236; let q = '';
    if (z.sk === 'lin') {
      const mxI = 7e-4, x = v => X + v / 1.2 * B, y = i => Y + H - Math.min(i, mxI) / mxI * H;
      for (let i = 0; i <= 6; i += 2) q += S.l(X, y(i * 1e-4), X + B, y(i * 1e-4), 'lh') + S.t(X - 7, y(i * 1e-4) + 4, i / 10 + '', 'ts en'); q += S.t(X - 50, Y + 6, 'mA', 'ts');
      [.6, .8, 1, 1.2].forEach(g => { let d = ''; for (let v = 0; v <= 1.201; v += .02) d += (d ? 'L' : 'M') + x(v).toFixed(1) + ' ' + y(I(g, v)).toFixed(1); q += S.p(d, 'l2', 'opacity=".5"') + S.t(x(1.19), y(I(g, 1.2)) - 6, 'Gate ' + de(g, 1) + ' V', 'ts en'); });
      let d = ''; for (let v = 0; v <= 1.201; v += .02) d += (d ? 'L' : 'M') + x(v).toFixed(1) + ' ' + y(I(z.g, v)).toFixed(1);
      q += S.p(d, 'lm') + S.c(x(z.d), y(id), 7, 'p', 'style="stroke:var(--bg);stroke-width:2"'); for (let v = 0; v <= 1.2; v += .4) q += S.t(x(v), Y + H + 20, de(v, 1) + ' V', 'ts mi'); q += S.t(X + B, Y + H + 38, 'Drain-Spannung', 'ts en');
    } else {
      const x = v => X + v / 1.2 * B, y = i => Y + H - (Math.log10(Math.max(i, 1e-11)) + 11) / 8 * H; for (let e1 = -11; e1 <= -3; e1 += 2) q += S.l(X, y(10 ** e1), X + B, y(10 ** e1), 'lh') + S.t(X - 7, y(10 ** e1) + 4, si(10 ** e1, 'A', 1), 'ts en');
      let d = ''; for (let v = 0; v <= 1.201; v += .01) d += (d ? 'L' : 'M') + x(v).toFixed(1) + ' ' + y(I(v, Math.max(z.d, .05))).toFixed(1); q += S.l(x(VT), Y, x(VT), Y + H, 'l2 dash') + S.t(x(VT) + 7, Y + H - 8, 'Schwellspannung 0,4 V', 'ts') + S.p(d, 'lm') + S.c(x(z.g), y(I(z.g, Math.max(z.d, .05))), 7, 'p', 'style="stroke:var(--bg);stroke-width:2"');
      for (let v = 0; v <= 1.2; v += .4) q += S.t(x(v), Y + H + 20, de(v, 1) + ' V', 'ts mi'); q += S.t(X + B, Y + H + 38, 'Gate-Spannung', 'ts en');
    }
    $('.b', el).innerHTML = S.svg(490, 296, q, 'Kennlinie des Transistors', 'mittel');
    $('.aus', el).innerHTML = werte([['Betriebszustand', zu ? 'gesperrt' : sat ? 'Sättigung' : 'linear'], ['Drain-Strom', id < 1e-15 ? '0 A' : si(id, 'A')], ['Strom gegenüber 0 V am Gate', z.d > 0 ? '× ' + (id / I(0, z.d) > 999 ? sci(id / I(0, z.d), 0) : de(id / I(0, z.d), 1)) : '–']]) + `<p class="hinweis">${zu ? 'Unterhalb der Schwellspannung ist der Transistor nicht ganz aus: Der Strom sinkt nur um eine Zehnerpotenz je rund 75 mV. Dieser Leckstrom ist der Grund, warum Chips auch im Leerlauf Energie verbrauchen. Schalte die Kennlinie auf „Schaltverhalten“ um.' : sat ? 'Der Kanal endet vor dem Drain. Mehr Drain-Spannung bringt kaum noch mehr Strom, der Transistor arbeitet als Stromquelle.' : 'Der Kanal reicht bis zum Drain. Der Transistor verhält sich wie ein Widerstand, den das Gate einstellt.'}</p><p class="modell">Modell: Langkanal-Näherung mit glattem Übergang zum Unterschwellbereich. Moderne Kurzkanal-Transistoren weichen davon ab.</p>`;
  }, { g: v => de(v, 2) + ' V', d: v => de(v, 2) + ' V' });
});

lab('dennard', 'Schrumpfen mit und ohne Dennard', 'Verkleinere einen Transistor um den Faktor κ. Im klassischen Fall sinkt die Spannung mit. Seit etwa 2005 geht das kaum noch.', el => {
  const z = { k: 1.4, f: 'dennard' };
  el.innerHTML += `<div class="steuer">${ctl.regler('k', 'Verkleinerung κ', 1, 3, .05, 1.4)}${ctl.seg('f', 'Regel', [['dennard', 'Spannung sinkt mit'], ['takt', 'Spannung bleibt, Takt steigt'], ['fest', 'Spannung und Takt bleiben']], 'dennard')}</div><div class="buehne"></div><div class="aus"></div>`;
  binde(el, z, () => {
    const k = z.k, V = z.f === 'dennard' ? 1 / k : 1, f = z.f === 'fest' ? 1 : k, C = 1 / k, A = 1 / k / k, P = C * V * V * f, D = P / A;
    const R = [['Fläche je Transistor', A, 'd'], ['Kapazität', C, 'd'], ['Spannung', V, 'd'], ['Takt', f, 'm'], ['Leistung je Transistor', P, 'i'], ['Leistung je Fläche', D, 'p']];
    let s = ''; const mx = 9, x0 = 190, bw = 400, X = v => x0 + (Math.log(v) - Math.log(1 / mx)) / (2 * Math.log(mx)) * bw;
    R.forEach(([t, v, c], i) => { const y = 18 + i * 38; s += S.t(x0 - 14, y + 17, t, 'en') + S.r(Math.min(X(1), X(v)), y, Math.max(2, Math.abs(X(v) - X(1))), 22, c) + S.t(X(v) + (v >= 1 ? 8 : -8), y + 17, '× ' + de(v, 2), 'tb' + (v >= 1 ? '' : ' en')); });
    s += S.l(X(1), 8, X(1), 246, 'ls') + S.t(X(1), 264, 'vorher', 'mi ts') + S.t(x0, 264, '÷ 9', 'ts') + S.t(x0 + bw, 264, '× 9', 'ts en');
    $('.buehne', el).innerHTML = S.svg(660, 272, s, 'Balken zeigen, wie sich Kenngrößen beim Schrumpfen verändern', 'breit');
    $('.aus', el).innerHTML = `<p class="hinweis">${z.f === 'dennard' ? '<b>Der goldene Fall:</b> Mehr Transistoren, höherer Takt, und die Leistung je Fläche bleibt genau gleich. So wurden Chips rund 30 Jahre lang schneller, ohne heißer zu werden.' : z.f === 'takt' ? `<b>Die Hitzefalle:</b> Ohne sinkende Spannung steigt die Leistung je Fläche auf das ${de(D, 1)}-Fache. Genau daran endete um 2005 der Wettlauf um Gigahertz.` : `<b>Der heutige Kompromiss:</b> Selbst ohne Taktsteigerung wächst die Leistung je Fläche auf das ${de(D, 1)}-Fache. Deshalb bleiben große Teile eines Chips zeitweise abgeschaltet („dark silicon“).`}</p><p class="modell">Rechnung: Leistung ∝ Kapazität × Spannung² × Takt, Leckströme sind nicht enthalten.</p>`;
  }, { k: v => '÷ ' + de(v, 2) });
});

lab('formen', 'Vom flachen Kanal zum gestapelten Transistor', 'Alle Bilder zeigen denselben Schnitt quer zum Strom: Der Strom fließt aus der Bildebene auf dich zu. Rot ist das Gate, grün und gelb sind die Kanäle.', el => {
  const F = {
    planar: ['Planar', 'bis etwa 2011', 'Eine Seite', 'Das Gate liegt nur oben auf. Bei kurzen Kanälen zieht auch der Drain an den Ladungsträgern, der Transistor schließt nicht mehr sauber.', () => S.r(60, 220, 520, 130, 'dt') + S.r(60, 220, 120, 60, 'pb') + S.r(460, 220, 120, 60, 'pb') + S.r(180, 220, 280, 16, 'd') + S.r(120, 208, 400, 12, 'i') + S.r(120, 110, 400, 98, 'p') + S.t(320, 165, 'Gate', 'mi tw tk') + S.t(320, 262, 'Kanal nur an der Oberfläche', 'mi') + S.t(120, 256, 'Isolation', 'mi ts') + S.t(520, 256, 'Isolation', 'mi ts') + S.t(320, 325, 'Silizium', 'mi')],
    finfet: ['FinFET', 'Serie ab 2011/2012 (Intel 22 nm)', 'Drei Seiten', 'Der Kanal steht als schmale Finne auf. Das Gate greift von drei Seiten zu. Mehr Strom gibt es nur in ganzen Finnen: eine, zwei oder drei.', () => S.r(60, 280, 520, 70, 'dt') + S.r(60, 250, 520, 30, 'pb') + S.r(100, 70, 440, 180, 'p') + [170, 300, 430].map(x => S.r(x - 7, 108, 54, 142, 'i') + S.r(x, 115, 40, 165, 'd')).join('') + S.t(320, 96, 'Gate', 'mi tw tk') + S.t(190, 200, 'Finne', 'mi tn ts') + S.t(320, 200, 'Finne', 'mi tn ts') + S.t(450, 200, 'Finne', 'mi tn ts') + S.t(320, 325, 'Silizium', 'mi')],
    sheet: ['Nanosheet (GAA)', 'Serie ab 2022 (Samsung), 2025 (TSMC N2, Intel 18A)', 'Vier Seiten', 'Mehrere dünne Lagen liegen übereinander, das Gate umschließt jede vollständig. Über die Breite der Lagen lässt sich der Strom stufenlos wählen.', () => S.r(60, 290, 520, 60, 'dt') + S.r(60, 265, 520, 25, 'pb') + S.r(130, 50, 380, 215, 'p') + [95, 150, 205].map(y => S.r(193, y - 7, 254, 38, 'i') + S.r(200, y, 240, 24, 'd') + S.t(320, y + 17, 'Lage', 'mi tn ts')).join('') + S.t(320, 78, 'Gate', 'mi tw tk') + S.t(320, 325, 'Silizium', 'mi')],
    cfet: ['CFET', 'Forschung, Demonstratoren seit 2020', 'Vier Seiten, zwei Etagen', 'n- und p‑Transistor stehen übereinander statt nebeneinander. Ein Inverter braucht so nur noch etwa die halbe Grundfläche.', () => S.r(60, 312, 520, 40, 'dt') + S.r(60, 296, 520, 16, 'pb') + S.r(130, 24, 380, 272, 'p') + [58, 100].map(y => S.r(194, y - 6, 252, 32, 'bg') + S.r(200, y, 240, 20, 'd') + S.t(320, y + 15, 'n‑Kanal', 'mi tn ts')).join('') + S.r(130, 148, 380, 16, 'pb') + [190, 232].map(y => S.r(194, y - 6, 252, 32, 'bg') + S.r(200, y, 240, 20, 'i') + S.t(320, y + 15, 'p‑Kanal', 'mi tn ts')).join('') + S.t(320, 160, 'Trennschicht', 'mi ts') + S.t(320, 46, 'Gate', 'mi tw tb') + S.t(320, 337, 'Silizium', 'mi')]
  }, z = { f: 'planar' };
  el.innerHTML += `<div class="steuer">${ctl.seg('f', 'Bauform', Object.entries(F).map(([k, v]) => [k, v[0]]), 'planar')}</div><div class="buehne"></div><div class="aus"></div>`;
  binde(el, z, () => { const f = F[z.f]; $('.buehne', el).innerHTML = S.svg(640, 360, f[4](), 'Querschnitt ' + f[0], 'breit'); $('.aus', el).innerHTML = werte([['Gate umschließt', f[2]], ['Einsatz', f[1]]]) + `<p class="hinweis">${f[3]}</p>`; });
  $$('dd', el).forEach(d => d.style.fontSize = '1.2rem');
});
