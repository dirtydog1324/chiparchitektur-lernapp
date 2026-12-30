/* Labore: Prozessschritte, Auflösung, Ausbeute, Belichterstrahlengang */
lab('prozess', 'Einen Transistor bauen, Schicht für Schicht', 'Gehe die Schritte durch, mit denen aus einer blanken Scheibe ein verdrahteter Transistor entsteht. Gezeigt ist der übersichtliche klassische Ablauf mit Polysilizium-Gate.', el => {
  const X0 = 40, W = 600, Y = 230; // Waferoberfläche
  const T = [
    ['Blanker Wafer', 'Ausgangspunkt ist eine polierte Siliziumscheibe, hier leicht p‑dotiert.'],
    ['Isolationsgräben', 'Gräben werden geätzt und mit Siliziumdioxid gefüllt. Sie trennen benachbarte Transistoren elektrisch.'],
    ['Gate-Oxid', 'Eine wenige Nanometer dünne Isolierschicht entsteht. In modernen Prozessen ist es ein Stapel mit Hafniumoxid.'],
    ['Polysilizium', 'Aus der Gasphase scheidet sich eine leitfähige Schicht ab. Aus ihr wird das Gate.'],
    ['Fotolack', 'Lichtempfindlicher Lack wird aufgeschleudert und getrocknet.'],
    ['Belichten', 'Licht fällt durch die Maske. Wo es auf den Lack trifft, ändert sich dessen Löslichkeit.'],
    ['Entwickeln', 'Die belichteten Stellen lösen sich auf. Der Lack trägt nun das Muster der Maske.'],
    ['Ätzen', 'Ein Plasma trägt das Polysilizium überall dort ab, wo kein Lack schützt.'],
    ['Lack entfernen', 'Der Rest des Lacks wird verascht. Das Gate steht frei.'],
    ['Implantation', 'Beschleunigte Phosphor- oder Arsenionen dringen ein. Das Gate deckt den Kanal ab, deshalb liegen Source und Drain automatisch richtig. Ein kurzer Hitzeschritt heilt das Gitter aus.'],
    ['Zwischenschicht', 'Ein Isolator deckt alles ab und wird mit chemisch-mechanischem Polieren eingeebnet.'],
    ['Kontakte', 'Löcher werden bis zu Source, Drain und Gate geätzt und mit Metall, oft Wolfram, gefüllt.'],
    ['Erste Metallebene', 'Gräben werden mit Kupfer gefüllt, der Überstand wird wegpoliert. Darüber folgen in der Praxis zehn und mehr weitere Ebenen nach demselben Muster.']
  ];
  const z = { i: 0 }; el.addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b) { z.i = +b.dataset.s; los(); } });
  el.innerHTML += `<div class="reihe" style="margin:16px 0 0">${ctl.knopf('vor', 'Zurück', 1)}${ctl.knopf('weiter', 'Nächster Schritt')}<b class="nr"></b></div><div class="schritte" role="group" aria-label="Schritt wählen"></div><div class="buehne"></div><div class="aus"></div>`;
  const los = binde(el, z, () => {
    const i = z.i; let s = S.r(X0, Y, W, 110, 'dt') + S.t(X0 + W / 2, Y + 96, 'Siliziumwafer', 'mi'); if (i === 0) { s += `<ellipse cx="340" cy="92" rx="230" ry="62" class="d"/><ellipse cx="340" cy="86" rx="230" ry="62" class="dt" style="stroke:var(--diff);stroke-width:2"/>` + S.r(334, 80, 12, 6, 'p') + S.p('M334 86L40 230M346 86L640 230', 'l2 dash') + S.t(340, 46, 'ganzer Wafer, 300 mm', 'mi') + S.t(352, 78, 'dieser winzige Ausschnitt', 'ts') + S.t(340, 222, 'stark vergrößert', 'mi ts'); }
    if (i >= 1) s += [[X0, 70], [X0 + W - 70, 70]].map(([x, w]) => S.r(x, Y, w, 46, 'pb') + S.t(x + w / 2, Y + 28, 'Oxid', 'mi ts')).join('');
    if (i >= 9) s += S.p(`M${X0 + 70} ${Y}h190v20a14 14 0 0 1-14 14h-162a14 14 0 0 1-14-14z`, 'd') + S.p(`M${X0 + 340} ${Y}h190v20a14 14 0 0 1-14 14h-162a14 14 0 0 1-14-14z`, 'd') + S.t(X0 + 165, Y + 23, 'Source', 'mi tn tb') + S.t(X0 + 435, Y + 23, 'Drain', 'mi tn tb');
    const gx = X0 + 250, gw = 100;
    if (i >= 10) s += S.r(X0, Y - 104, W, 104, 'it') + S.t(X0 + 80, Y - 80, 'Isolator', 'mi ts');
    if (i >= 2) s += i < 7 ? S.r(X0 + (i >= 1 ? 70 : 0), Y - 7, W - 140, 7, 'i') : S.r(gx, Y - 7, gw, 7, 'i');
    if (i >= 3) s += i < 7 ? S.r(X0, Y - 51, W, 44, 'p') + S.t(X0 + W / 2, Y - 23, 'Polysilizium', 'mi tw tb') : S.r(gx, Y - 51, gw, 44, 'p') + S.t(gx + gw / 2, Y - 23, 'Gate', 'mi tw tb');
    if (i >= 4 && i <= 7) { const ly = Y - 89; if (i < 6) s += S.r(X0, ly, W, 38, 'v') + (i === 5 ? S.r(X0, ly, 250, 38, 'vt') + S.r(gx + gw, ly, W - 350, 38, 'vt') : '') + S.t(gx + gw / 2, ly + 24, 'Fotolack', 'mi tw tb'); else s += S.r(gx, ly, gw, 38, 'v') + S.t(gx + gw / 2, ly + 24, 'Fotolack', 'mi tw tb'); }
    if (i === 5) { s += S.r(X0, 54, W, 26, 'pb') + S.r(gx, 54, gw, 26, 'k') + `<text x="${X0 + W / 2}" y="72" class="mi tb" style="fill:var(--bg)">Maske</text>`; for (let k = 0; k < 13; k++) { const x = X0 + 24 + k * 46; const zu = x > gx - 8 && x < gx + gw + 8; s += S.pfeil(x, 14, x, zu ? 52 : 136, 'li', 7); } }
    if (i === 7) for (let k = 0; k < 12; k++) { const x = X0 + 28 + k * 50; if (x < gx - 6 || x > gx + gw + 6) s += S.pfeil(x, 150, x, 218, 'l2 dash', 7); }
    if (i === 9) for (let k = 0; k < 13; k++) { const x = X0 + 24 + k * 46; const zu = x > gx - 8 && x < gx + gw + 8; s += S.pfeil(x, 90, x, zu ? Y - 54 : Y - 3, 'ld', 7); } if (i === 9) s += S.t(X0 + W / 2, 78, 'Phosphor- oder Arsenionen', 'mi tb');
    if (i >= 11) s += S.r(X0 + 145, Y - 104, 40, 104, 'k') + S.r(X0 + 415, Y - 104, 40, 104, 'k') + S.r(gx + 35, Y - 104, 30, 53, 'k');
    if (i >= 12) s += S.r(X0, Y - 140, W, 36, 'it') + S.r(X0 + 95, Y - 140, 130, 36, 'm') + S.r(X0 + 265, Y - 140, 70, 36, 'm') + S.r(X0 + 375, Y - 140, 130, 36, 'm') + S.t(X0 + 160, Y - 117, 'Kupfer', 'mi tw tb') + S.t(X0 + 440, Y - 117, 'Kupfer', 'mi tw tb');
    $('.buehne', el).innerHTML = S.svg(680, 350, s, T[i][0] + ': ' + T[i][1], 'breit');
    $('.aus', el).innerHTML = `<p class="hinweis"><b>${T[i][0]}.</b> ${T[i][1]}</p>`; $('.nr', el).textContent = `Schritt ${i + 1} von ${T.length}`;
    $('.schritte', el).innerHTML = T.map((t, k) => `<button type="button" data-s="${k}" aria-label="Schritt ${k + 1}: ${t[0]}" title="${t[0]}" class="${k < i ? 'da' : k === i ? 'jetzt' : ''}"></button>`).join(''); $('[data-b=vor]', el).disabled = i === 0; $('[data-b=weiter]', el).textContent = i === T.length - 1 ? 'Von vorn' : 'Nächster Schritt';
  }, {}, { vor: () => z.i = Math.max(0, z.i - 1), weiter: () => z.i = (z.i + 1) % T.length });
});

lab('rayleigh', 'Wie fein kann Licht zeichnen?', 'Wähle eine Lichtquelle und eine Linienbreite. Oben siehst du die Maske, darunter das Bild, das die Linse auf den Wafer wirft.', el => {
  const Q = { g: ['g-Linie, 436 nm', 436, .45], i: ['i-Linie, 365 nm', 365, .6], krf: ['KrF-Laser, 248 nm', 248, .8], arf: ['ArF-Laser, 193 nm', 193, .93], arfi: ['ArF-Immersion, 193 nm', 193, 1.35], euv: ['EUV, 13,5 nm', 13.5, .33], hna: ['High-NA-EUV, 13,5 nm', 13.5, .55] };
  const z = { q: 'arfi', lb: Math.log10(60) };
  el.innerHTML += `<div class="steuer">${ctl.wahl('q', 'Lichtquelle', Object.entries(Q).map(([k, v]) => [k, v[0]]), 'arfi')}${ctl.regler('lb', 'Linienbreite (halber Linienabstand)', .8, 2.7, .01, z.lb)}</div><div class="buehne a"></div><div class="aus"></div><h4>Kleinste Linienbreite je Lichtquelle bei k₁ = 0,3</h4><div class="buehne b"></div>`;
  binde(el, z, () => {
    const [name, L, NA] = Q[z.q], hp = 10 ** z.lb, nu = L / (4 * NA * hp), M = nu >= 1 ? 0 : 2 / Math.PI * (Math.acos(nu) - nu * Math.sqrt(1 - nu * nu)), k1 = hp * NA / L;
    const n = 6, X = 40, W = 600, p = W / n; let s = S.t(X, 16, 'Maske', 'ts tb');
    for (let i = 0; i < n; i++) s += S.r(X + i * p + p / 4, 24, p / 2, 30, 'k');
    s += S.r(X, 24, W, 30, 'no', 'style="stroke:var(--line)"') + S.t(X, 78, 'Lichtintensität auf dem Wafer, gestrichelt: Schwelle des Lacks', 'ts tb');
    const y = v => 170 - v * 78; let d = ''; for (let k = 0; k <= 300; k++) { const u = k / 300 * n, v = .5 + .5 * M * 1.27 * Math.cos(2 * Math.PI * u); d += (k ? 'L' : 'M') + (X + k * 2) + ' ' + y(clamp(v, 0, 1)).toFixed(1); }
    s += S.p(d + `L${X + W} 170L${X} 170z`, 'it') + S.p(d, 'li') + S.l(X, y(.5), X + W, y(.5), 'l2 dash') + S.t(X, 200, 'Lack nach dem Entwickeln', 'ts tb') + S.r(X, 246, W, 16, 'dt');
    const gut = M > .2, rand = M > .06; const r = zufall(9);
    for (let i = 0; i < n; i++) { if (gut) s += S.r(X + i * p + p / 4, 208, p / 2, 38, 'v'); else if (rand) { let q = `M${X + i * p + p / 4} 246`; for (let j = 0; j <= 6; j++) q += `L${X + i * p + p / 4 + (r() - .5) * 22} ${246 - j * 5}`; for (let j = 6; j >= 0; j--) q += `L${X + i * p + p * .75 + (r() - .5) * 22} ${246 - j * 5}`; s += S.p(q + 'z', 'v'); } }
    if (!rand) s += S.r(X, 230, W, 16, 'v', 'opacity=".55"');
    $('.a', el).innerHTML = S.svg(680, 270, s, 'Maske, Luftbild und Lackprofil', 'breit');
    $('.aus', el).innerHTML = werte([['Bildkontrast', de(Math.min(1, M * 1.27) * 100) + ' %'], ['Prozessfaktor k₁', de(k1, 2)], ['Physikalische Grenze (k₁ = 0,25)', deMax(.25 * L / NA, 1) + ' nm'], ['Schärfentiefe λ/NA²', de(L / NA / NA) + ' nm']]) + `<p class="hinweis">${nu >= 1 ? '<b>Kein Bild:</b> Die Linse fängt die gebeugten Strahlen nicht mehr ein. Auf dem Wafer kommt gleichmäßiges Licht an.' : gut ? '<b>Sauber gedruckt.</b> Der Kontrast reicht, damit der Lack klar zwischen Linie und Lücke unterscheidet.' : rand ? '<b>Grenzbereich:</b> Kanten werden rau. Fertiger helfen mit schräger Beleuchtung, Phasenmasken und vorverzerrten Masken nach.' : '<b>Zu wenig Kontrast.</b> Die Linien verschmelzen.'}</p><p class="modell">Modell: Kontrast einer beugungsbegrenzten Linse bei inkohärenter Beleuchtung. Reale Belichter nutzen teilkohärentes Licht und erreichen kurz vor der Grenze mehr Kontrast.</p>`;
    let b = ''; const E = Object.entries(Q), x = v => 210 + (Math.log10(v) - .7) / (2.7 - .7) * 380;
    
    E.forEach(([k, [t, l, na]], i) => { const v = .3 * l / na; b += S.t(200, i * 30 + 21, t, 'en ' + (k === z.q ? 'tb' : '')) + S.r(210, i * 30 + 6, x(v) - 210, 20, k === z.q ? 'm' : 'pb') + S.t(x(v) + 8, i * 30 + 21, deMax(v, v < 20 ? 1 : 0) + ' nm', 'tb'); });
    $('.b', el).innerHTML = S.svg(680, E.length * 30 + 4, b, 'Vergleich der Auflösungsgrenzen', 'breit');
  }, { lb: v => deMax(10 ** v, 10 ** v < 20 ? 1 : 0) + ' nm' });
});

lab('ausbeute', 'Wafer, Defekte und Kosten', 'Staubkörner und Prozessfehler treffen den Wafer zufällig. Je größer ein Chip ist, desto eher trifft ihn mindestens einer.', el => {
  const z = { a: 100, d: .1, s: 4, m: 'eins', w: 12000 };
  el.innerHTML += `<div class="steuer">${ctl.regler('a', 'Chipfläche', 25, 850, 5, 100)}${ctl.regler('d', 'Defektdichte', .02, .6, .01, .1)}${ctl.regler('w', 'Kosten je Wafer (Annahme)', 2000, 30000, 500, 12000)}<div class="reihe">${ctl.knopf('neu', 'Neuer Wafer', 1)}</div></div><div class="zwei"><div class="buehne"></div><div class="aus"></div></div>`;
  binde(el, z, () => {
    const R = 150, rand = 3, k = Math.sqrt(z.a), fuge = .1, D0 = z.d / 100, r = zufall(z.s * 977), def = [], nD = Math.round(D0 * Math.PI * R * R);
    for (let i = 0; i < nD; i++) { const t = r() * 2 * Math.PI, q = Math.sqrt(r()) * R; def.push([q * Math.cos(t), q * Math.sin(t)]); }
    const st = k + fuge, dies = [], zeile = (ox, oy) => { const L = []; for (let i = -Math.ceil(R / st) - 1; i <= R / st + 1; i++) for (let j = -Math.ceil(R / st) - 1; j <= R / st + 1; j++) { const x = i * st + ox, y = j * st + oy; if ([[x, y], [x + k, y], [x, y + k], [x + k, y + k]].every(([a, b]) => a * a + b * b <= (R - rand) ** 2)) L.push([x, y]); } return L; };
    let D = []; for (const [a, b] of [[0, 0], [-k / 2, 0], [0, -k / 2], [-k / 2, -k / 2]]) { const L = zeile(a, b); if (L.length > D.length) D = L; }
    let gut = 0, s = S.c(170, 170, 158, 'pb') + S.p('M160 328a10 10 0 0 1 20 0z', 'bg');
    const f = 158 / R; D.forEach(([x, y]) => { const t = def.some(([a, b]) => a >= x && a <= x + k && b >= y && b <= y + k); if (!t) gut++; s += S.r(170 + x * f, 170 + y * f, k * f - .6, k * f - .6, t ? 'p' : 'd'); });
    if (def.length < 900) def.forEach(([a, b]) => s += S.c(170 + a * f, 170 + b * f, def.length > 300 ? 1.3 : 2.1, 'k'));
    $('.buehne', el).innerHTML = S.svg(340, 340, s, `Wafer mit ${D.length} Chips, davon ${gut} fehlerfrei`);
    const AD = z.a * D0, po = Math.exp(-AD), mu = ((1 - Math.exp(-AD)) / AD) ** 2, nb = (1 + AD / 3) ** -3;
    $('.aus', el).innerHTML = werte([['Chips auf dem Wafer', D.length], ['auf diesem Wafer fehlerfrei', gut + ' (' + de(gut / D.length * 100) + ' %)'], ['Kosten je gutem Chip', gut ? de(z.w / (D.length * nb), 2) + ' $' : '–']]) +
      `<div class="scroll"><table style="margin-top:14px"><thead><tr><th>Ausbeutemodell</th><th>Vorhersage</th></tr></thead><tbody><tr><td>Poisson: exp(−A·D)</td><td>${de(po * 100, 1)} %</td></tr><tr><td>Murphy</td><td>${de(mu * 100, 1)} %</td></tr><tr><td>negativ binomial, α = 3</td><td>${de(nb * 100, 1)} %</td></tr></tbody></table></div><p class="hinweis">Grün heißt fehlerfrei, Rot heißt mindestens ein Defekt. ${z.a > 400 ? 'Bei dieser Größe lohnt es sich, den Entwurf in mehrere Chiplets aufzuteilen oder defekte Teile abzuschalten.' : z.a < 60 ? 'Kleine Chips sind robust: Ein Defekt kostet nur wenig Fläche.' : 'Vergrößere die Fläche und beobachte, wie die Ausbeute stärker fällt als die Chipzahl.'}</p><p class="modell">300-mm-Wafer, 3 mm Rand, quadratische Chips. Defekte sind hier gleichmäßig zufällig verteilt. Der Kostenwert nutzt das negativ binomiale Modell und den eingestellten Waferpreis, ohne Test und Gehäuse.</p>`;
  }, { a: v => de(v) + ' mm²', d: v => de(v, 2) + ' je cm²', w: v => de(v) + ' $' }, { neu: () => z.s++ });
});
