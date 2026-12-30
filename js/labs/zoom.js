/* Zoom-Fahrt der Startseite: sechs verschachtelte Ebenen vom Chip bis zum Kristallgitter.
   Farben fest (heller Leuchttisch), damit das Fenster auch im dunklen Modus wie ein Leuchttisch wirkt. */
const ZOOM = (() => {
  const C = { ink: '#15171c', d: '#2db56a', p: '#c01f38', m: '#2563d9', i: '#eab308', v: '#8b4bd1', g: '#dfe3e9', gg: '#c3cad4', w: '#ffffff', dt: '#d8f0e1', mt: '#dbe6fc', pt: '#fbdde0', it: '#fbeec6', vt: '#ebdffa' };
  const R = (x, y, w, h, f, a = '') => `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${f}" ${a}/>`;
  const T = (x, y, s, gr = 21, f = C.ink, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" style="font-size:${gr}px;font-weight:700;fill:${f}">${s}</text>`;
  const block = (x, y, w, h, f, tf, name, gr) => R(x, y, w, h, tf) + `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${f}" stroke-width="2.5"/>` + (name ? name.split('|').map((n, i, a) => T(x + w / 2, y + h / 2 + 7 + (i - (a.length - 1) / 2) * 24, n, gr || 21)).join('') : '');
  const textur = (x, y, w, h, f, r, d = 9) => { let s = ''; for (let yy = y + 5; yy < y + h - 4; yy += d) { let xx = x + 5; while (xx < x + w - 8) { const b = 6 + r() * 26; if (r() > .22) s += R(xx, yy, Math.min(b, x + w - 5 - xx), d * .45, f, 'opacity=".28"'); xx += b + 3; } } return s; };

  function chip() {
    const r = zufall(7); let s = R(0, 0, 1000, 700, C.g) + R(24, 24, 952, 652, C.w);
    for (let i = 0; i < 46; i++) { s += R(30 + i * 20.4, 2, 11, 15, C.gg) + R(30 + i * 20.4, 683, 11, 15, C.gg); }
    s += block(40, 40, 60, 620, C.i, C.it) + block(900, 40, 60, 620, C.i, C.it);
    for (const x of [70, 930]) s += `<text transform="translate(${x + 7} 350) rotate(-90)" text-anchor="middle" style="font-size:21px;font-weight:700;fill:${C.ink}">Speicheranschluss (LPDDR)</text>`;
    const pk = [[116, 40], [312, 40], [116, 210], [312, 210]];
    pk.forEach(([x, y], i) => { s += block(x, y, 184, 158, C.m, C.mt) + textur(x, y, 184, 158, C.m, r) + R(x + 44, y + 64, 96, 32, C.mt) + T(x + 92, y + 87, 'P-Kern ' + (i + 1)); });
    s += block(116, 382, 380, 96, C.i, C.it) + textur(116, 382, 380, 96, C.i, r, 7) + R(206, 414, 200, 32, C.it) + T(306, 437, 'L2-Cache');
    for (let i = 0; i < 4; i++) s += block(116 + i * 96, 494, 88, 80, C.m, C.mt) + textur(116 + i * 96, 494, 88, 80, C.m, r, 11) + R(124 + i * 96, 520, 72, 28, C.mt) + T(160 + i * 96, 541, 'E-Kern', 19);
    s += block(116, 590, 184, 70, C.v, C.vt, 'Video|Kamera', 19) + block(312, 590, 184, 70, C.ink, C.g, 'Sicherheit|Ein-/Ausgabe', 19);
    s += block(512, 40, 372, 300, C.d, C.dt);
    for (let i = 0; i < 10; i++) { const x = 522 + (i % 5) * 71, y = 50 + (i / 5 | 0) * 142; s += R(x, y, 64, 134, C.w) + textur(x, y, 64, 134, C.d, r, 8) + `<rect x="${x}" y="${y}" width="64" height="134" fill="none" stroke="${C.d}" stroke-width="1.5"/>`; }
    s += R(616, 172, 164, 36, C.dt) + T(698, 197, 'Grafikprozessor');
    s += block(512, 356, 372, 122, C.i, C.it) + textur(512, 356, 372, 122, C.i, r, 7) + R(590, 400, 216, 34, C.it) + T(698, 424, 'gemeinsamer Cache');
    s += block(512, 494, 372, 166, C.p, C.pt);
    for (let i = 0; i < 48; i++) s += R(526 + (i % 12) * 29, 508 + (i / 12 | 0) * 36, 23, 28, C.p, 'opacity=".32"');
    s += R(560, 558, 276, 36, C.pt) + T(698, 583, 'KI-Beschleuniger (NPU)');
    return s;
  }
  function kern() {
    const r = zufall(21); let s = R(0, 0, 1000, 700, C.mt);
    const B = [[16, 16, 300, 150, C.v, C.vt, 'Sprung-|vorhersage'], [332, 16, 300, 150, C.i, C.it, 'L1-Befehlscache'], [648, 16, 336, 150, C.v, C.vt, 'Dekoder'],
    [16, 182, 300, 220, C.ink, C.g, 'Umbenennung|Reorder Buffer'], [332, 182, 300, 220, C.m, C.w, ''], [648, 182, 336, 220, C.p, C.pt, 'Vektor- und|Gleitkommaeinheit'],
    [16, 418, 300, 266, C.d, C.dt, 'Laden und|Speichern'], [332, 418, 300, 266, C.i, C.it, 'L1-Datencache'], [648, 418, 336, 266, C.i, C.it, 'L2-Steuerung|und Kennungen']];
    for (const b of B) { s += block(b[0], b[1], b[2], b[3], b[4], b[5]) + textur(b[0], b[1], b[2], b[3], b[4], r, 9); if (b[6]) { const z = b[6].split('|'), w = Math.max(...z.map(t => t.length)) * 12.4 + 18; s += R(b[0] + b[2] / 2 - w / 2, b[1] + b[3] / 2 - z.length * 14, w, z.length * 28, b[5]) + z.map((t, i) => T(b[0] + b[2] / 2, b[1] + b[3] / 2 + 7 + (i - (z.length - 1) / 2) * 26, t, 22)).join(''); } }
    s += R(340, 190, 284, 34, C.w) + T(482, 215, 'Ganzzahl-Rechenwerke', 22);
    return s;
  }
  function alu() {
    const r = zufall(33); let s = R(0, 0, 1000, 700, C.w);
    for (let z = 0; z < 16; z++) {
      const y = z * 44; s += R(0, y, 1000, 6, C.m, 'opacity=".85"');
      let x = -r() * 30; while (x < 1000) { const w = [22, 32, 44, 60, 86][r() * 5 | 0]; const f = [C.dt, C.mt, C.pt, C.it, C.vt][r() * 5 | 0]; s += R(x + 1, y + 8, w - 2, 34, f); for (let p = x + 7; p < x + w - 5; p += 11) s += R(p, y + 8, 3, 34, C.p, 'opacity=".55"'); x += w; }
    }
    const rr = zufall(5);
    for (let i = 0; i < 50; i++) { const x = rr() * 1000, y = (rr() * 16 | 0) * 44 + 12 + rr() * 24, w = 60 + rr() * 240, h = (1 + rr() * 5 | 0) * 44; s += R(x, y, w, 3.5, C.v, 'opacity=".75"') + R(x + w - 3.5, y, 3.5, h, C.ink, 'opacity=".5"'); }
    return s;
  }
  function zellen() {
    let s = R(0, 0, 1000, 700, C.w); const V = 40, G = 620;
    s += R(0, V, 1000, 44, C.m) + R(0, G, 1000, 44, C.m) + T(16, V + 30, 'Versorgung VDD', 24, '#fff', 'start') + T(16, G + 30, 'Masse', 24, '#fff', 'start');
    for (const y of [130, 180, 230]) s += R(0, y, 1000, 26, C.i, 'opacity=".75"');
    for (const y of [440, 490, 540]) s += R(0, y, 1000, 26, C.d);
    for (let i = 0; i < 9; i++) { const x = 70 + i * 105; const dummy = i === 3 || i === 7; s += R(x, 105, 26, 490, dummy ? C.gg : C.p); }
    const kont = [];
    for (let i = 0; i < 10; i++) { const x = 28 + i * 105; if (i !== 4 && i !== 8) { kont.push([x, 130, 126]); kont.push([x, 440, 126]); } }
    for (const [x, y, h] of kont) s += R(x - 9, y, 20, h, C.ink, 'opacity=".78"');
    s += R(19, 84, 20, 50, C.m) + R(229, 84, 20, 50, C.m) + R(19, 560, 20, 62, C.m) + R(554, 84, 20, 50, C.m) + R(554, 560, 20, 62, C.m) + R(764, 84, 20, 50, C.m);
    for (const [x, y, w] of [[120, 330, 230], [440, 350, 200], [660, 330, 220]]) s += R(x, y, w, 20, C.m);
    const schild = (x, y, b, t) => R(x - b / 2, y - 27, b, 38, C.w) + T(x, y, t, 25);
    s += schild(235, 392, 170, 'NAND-Gatter') + schild(655, 392, 160, 'NOR-Gatter') + schild(498, 300, 200, 'p‑Kanal (gelb)') + schild(498, 428, 200, 'n‑Kanal (grün)');
    return s;
  }
  function trans() {
    let s = R(0, 0, 1000, 700, C.w) + R(0, 560, 1000, 140, C.gg);
    s += T(500, 640, 'Siliziumsubstrat', 26);
    s += R(70, 120, 200, 440, C.dt) + R(730, 120, 200, 440, C.dt) + `<rect x="70" y="120" width="200" height="440" fill="none" stroke="${C.d}" stroke-width="4"/><rect x="730" y="120" width="200" height="440" fill="none" stroke="${C.d}" stroke-width="4"/>`;
    s += R(330, 40, 340, 520, C.p) + R(290, 100, 40, 460, C.g) + R(670, 100, 40, 460, C.g);
    for (const y of [170, 300, 430]) { s += R(326, y - 14, 348, 88, C.it) + R(270, y, 460, 60, C.d) + R(270, y, 460, 60, 'none', `stroke="${C.ink}" stroke-width="2"`); }
    s += T(500, 95, 'Gate', 30, '#fff') + T(170, 350, 'Source', 28) + T(830, 350, 'Drain', 28) + T(500, 209, 'Kanal', 24) + T(500, 339, 'Kanal', 24) + T(500, 469, 'Kanal', 24);
    s += R(110, 20, 120, 100, C.m) + R(770, 20, 120, 100, C.m);
    return s;
  }
  /* Blick entlang der [111]-Richtung: drei Bindungen liegen in der Ebene, die vierte zeigt zum Betrachter oder von ihm weg */
  function gitter() {
    let s = R(0, 0, 1000, 700, C.dt), b = '', at = ''; const a = 74, w = a * Math.sqrt(3);
    const atom = (x, y, P) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${P ? 31 : 23}" fill="${P ? C.i : C.d}" stroke="${C.ink}" stroke-width="3"/>` + T(x.toFixed(1), y + 7, P ? 'P' : 'Si', P ? 25 : 19);
    for (let j = -1; j < 8; j++) for (let i = -5; i < 10; i++) {
      const x = i * w + j * w / 2, y = j * 1.5 * a + 14; if (x < -80 || x > 1080) continue;
      b += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}v${a}M${x.toFixed(1)} ${y.toFixed(1)}l${(-w / 2).toFixed(1)} ${-a / 2}M${x.toFixed(1)} ${y.toFixed(1)}l${(w / 2).toFixed(1)} ${-a / 2}" stroke="${C.ink}" stroke-width="7" opacity=".4"/>`;
      at += atom(x, y, i === 2 && j === 3) + atom(x, y + a, false);
    }
    const px = 3.5 * w, py = 3 * 1.5 * a + 14;
    return s + b + at + `<circle cx="${px + 62}" cy="${py + 38}" r="14" fill="${C.m}" stroke="#fff" stroke-width="3"/>` + T(px + 62, py + 45, '−', 22, '#fff');
  }
  /* rx, ry, s: linke obere Ecke und Breite des Ausschnitts der nächsten Ebene, relativ zur Bildgröße */
  const E = [
    { name: 'Chip', b: 12e-3, f: chip, z: [116 / 1000, 44 / 700, .184], text: 'Der ganze Chip, etwa so groß wie ein Fingernagel. Jede Farbfläche hat eine Aufgabe: rechnen, Bilder erzeugen, Daten zwischenlagern, nach außen sprechen.' },
    { name: 'Kern', b: 2.2e-3, f: kern, z: [.37, .335, .2], text: 'Ein einzelner Prozessorkern. Das eigentliche Rechnen belegt nur einen kleinen Teil. Der Rest sorgt dafür, dass immer genug Befehle und Daten bereitliegen.' },
    { name: 'Rechenwerk', b: 60e-6, f: alu, z: [.42, .377, .12], text: 'Im Rechenwerk stehen genormte Bausteine in Reihen, die Standardzellen. Darüber verlaufen Leitungen in zehn und mehr Etagen.' },
    { name: 'Gatter', b: 1.2e-6, f: zellen, z: [.36, .6, .13], text: 'Hier sind logische Gatter zu erkennen. Wo eine rote Gate-Bahn einen grünen oder gelben Kanal kreuzt, sitzt ein Transistor.' },
    { name: 'Transistor', b: 110e-9, f: trans, z: [.44, .435, .12], text: 'Ein Nanosheet-Transistor im Längsschnitt. Das Gate umschließt drei dünne Siliziumlagen und entscheidet, ob Strom von Source nach Drain fließt.' },
    { name: 'Atome', b: 3e-9, f: gitter, text: 'Siliziumatome im Kristall, dazwischen ein Phosphoratom. Es bringt ein Elektron mehr mit, als das Gitter braucht, und macht das Material leitfähig. Jedes Atom hat vier Nachbarn, der vierte liegt hier genau davor oder dahinter.' }
  ];
  function start(el) {
    const n = E.length - 1; let z = 0, ziel = 0, raf = 0;
    el.innerHTML = `<div class="fenster"><svg viewBox="0 0 1000 700" role="img" aria-label="Zoom vom Chip bis zu den Atomen"><g id="zg"></g></svg></div><div class="mass"><i></i><span></span></div>
      <label class="sr" for="zoomregler">Zoomstufe</label><input type="range" id="zoomregler" min="0" max="${n}" step="0.01" value="0">
      <div class="stufen">${E.map((e, i) => `<button type="button" data-i="${i}">${e.name}</button>`).join('')}</div><p aria-live="polite"></p>`;
    const g = $('#zg', el), rg = $('input', el), txt = $('p', el), ms = $('.mass span', el), mb = $('.mass i', el);
    g.innerHTML = E.map((e, i) => `<g data-e="${i}" style="display:none">${e.f()}</g>`).join('');
    const G = $$('[data-e]', g); let letzte = -1;
    const mal = () => {
      const i = Math.min(n - 1, Math.floor(z)), f = z - i, [tx, ty, s] = E[i].z;
      const k = s ** f, x0 = tx * (1 - k) / (1 - s) * 1000, y0 = ty * (1 - k) / (1 - s) * 700, m = 1 / k;
      G.forEach((q, j) => { q.style.display = j === i || (j === i + 1 && f > .35) ? '' : 'none'; });
      G[i].setAttribute('transform', `scale(${m}) translate(${-x0} ${-y0})`); G[i].style.opacity = 1;
      if (f > .35) { G[i + 1].setAttribute('transform', `scale(${m}) translate(${-x0} ${-y0}) translate(${tx * 1000} ${ty * 700}) scale(${s})`); G[i + 1].style.opacity = clamp((f - .35) / .4, 0, 1); }
      const br = E[i].b ** (1 - f) * E[i + 1].b ** f, roh = br * .24, ex = 10 ** Math.floor(Math.log10(roh)), v = [5, 2, 1].find(q => q * ex <= roh) * ex;
      ms.textContent = si(v, 'm', 1); mb.style.width = (v / br * el.firstElementChild.clientWidth) + 'px';
      const nah = Math.round(z); if (nah !== letzte) { letzte = nah; txt.textContent = E[nah].text; $$('.stufen button', el).forEach((b, j) => b.setAttribute('aria-pressed', j === nah)); }
      rg.value = z;
    };
    const lauf = () => { if (!el.isConnected) return; const d = ziel - z; if (Math.abs(d) < .004) { z = ziel; mal(); raf = 0; return; } z += clamp(d * .07, -.035, .035); mal(); raf = requestAnimationFrame(lauf); };
    const zu = i => { ziel = i; if (matchMedia('(prefers-reduced-motion:reduce)').matches) { z = ziel; mal(); } else if (!raf) raf = requestAnimationFrame(lauf); };
    rg.addEventListener('input', () => { z = ziel = +rg.value; mal(); });
    $('.stufen', el).addEventListener('click', e => { const b = e.target.closest('button'); if (b) zu(+b.dataset.i); });
    $('.fenster', el).addEventListener('click', () => zu(ziel >= n ? 0 : Math.floor(ziel + 1.001)));
    $('.fenster', el).style.cursor = 'zoom-in';
    mal();
  }
  return { start };
})();
lab('zoom', 'Vom Chip zum Atom', 'Ziehe den Regler oder tippe auf eine Stufe. Zwischen den Stufen ist der Maßstab gerafft, die Balkenlänge unten links stimmt aber in jeder Ansicht. Aufteilung und Farben sind schematisch.', el => { const d = document.createElement('div'); d.className = 'zoomlab'; d.style.cssText = 'background:var(--ruby);padding:clamp(12px,3vw,26px);margin-top:16px'; el.append(d); ZOOM.start(d); });
