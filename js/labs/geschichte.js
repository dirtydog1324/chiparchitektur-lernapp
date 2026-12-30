/* Labore: Messreihen seit 1971, Zeitachse */
lab('trend', 'Fünf Jahrzehnte Mikroprozessoren in Messdaten', 'Jeder Punkt ist ein realer Prozessor. Die Achse ist logarithmisch: Eine Gerade bedeutet exponentielles Wachstum. Fahre über die Punkte oder tippe sie an.', el => {
  const REIHEN = [
    { k: 'trans', name: 'Transistoren pro Chip', c: 'm', fmt: v => gross(v), y: [1e3, 1e12], ticks: [1e3, 1e6, 1e9, 1e12] },
    { k: 'takt', name: 'Taktfrequenz', c: 'p', fmt: v => v >= 1000 ? deMax(v / 1000, 2) + ' GHz' : deMax(v, 1) + ' MHz', y: [.3, 2e4], ticks: [1, 100, 1e4] },
    { k: 'watt', name: 'Typische Leistung', c: 'i', fmt: v => deMax(v, v < 10 ? 1 : 0) + ' W', y: [.1, 2e3], ticks: [.1, 10, 1000] },
    { k: 'kerne', name: 'Logische Kerne', c: 'v', fmt: v => de(v), y: [.6, 600], ticks: [1, 10, 100] }
  ];
  /* Ergänzungen nach 2021 aus Herstellerangaben, siehe Quellenverzeichnis */
  const NEU = [[2022.2, 80e9, 'NVIDIA H100'], [2024.2, 208e9, 'NVIDIA Blackwell (2 Dies)'], [2026, 336e9, 'NVIDIA Rubin (2 Dies)']];
  el.innerHTML += `<div class="buehne rel"></div><ul class="legende"><li><i class="m" style="background:var(--metal)"></i>Prozessoren aus der Messreihe von Rupp u. a.</li><li><i style="border:3px solid var(--metal)"></i>ergänzte Grafikprozessoren, Herstellerangaben</li></ul>
  <details class="tief"><summary>Werte als Tabelle</summary><div class="scroll" style="max-height:340px" tabindex="0" role="region" aria-label="Messwerte je Jahr"><table><thead><tr><th>Jahr</th><th>Transistoren</th><th>Takt</th><th>Leistung</th><th>Kerne</th></tr></thead><tbody></tbody></table></div></details>`;
  const B = $('.buehne', el);
  const jahre = {}; REIHEN.forEach(r => TREND[r.k].forEach(([j, v]) => { const q = Math.floor(j); (jahre[q] ??= {})[r.k] = Math.max(jahre[q][r.k] || 0, v); }));
  $('tbody', el).innerHTML = Object.entries(jahre).map(([j, o]) => `<tr><td>${j}</td>${REIHEN.map(r => `<td>${o[r.k] ? r.fmt(o[r.k]) : '–'}</td>`).join('')}</tr>`).join('');
  $('details', el).insertAdjacentHTML('beforeend', '<p style="padding:0 18px 10px">Je Jahr ist der höchste Wert der Messreihe angegeben.</p>');
  const mal = () => {
    const eng = B.clientWidth < 560, W = Math.max(270, B.clientWidth - 28), L = 66, Rr = 14, H = W < 560 ? 118 : 128, P = 40, x = j => L + (j - 1970) / 57 * (W - L - Rr);
    let s = '';
    REIHEN.forEach((r, i) => {
      const o = 26 + i * (H + P), y = v => o + H - (Math.log10(v) - Math.log10(r.y[0])) / (Math.log10(r.y[1]) - Math.log10(r.y[0])) * H;
      s += S.t(L, o - 9, r.name, 'tb');
      r.ticks.forEach(t => { s += S.l(L, y(t), W - Rr, y(t), 'lh') + S.t(L - 8, y(t) + 4, r.k === 'trans' ? (t >= 1e12 ? '1 Bio.' : t >= 1e9 ? '1 Mrd.' : t >= 1e6 ? '1 Mio.' : '1.000') : r.fmt(t), 'ts en'); });
      if (r.k === 'trans') { const a = 2300, f = j => a * 2 ** ((j - 1971.9) / 2); s += S.l(x(1971.9), y(f(1971.9)), x(2026), y(f(2026)), 'l2 dash') + S.t(L + 6, y(6e10), eng ? 'gestrichelt: × 2 in 2 Jahren' : 'gestrichelt: Verdopplung alle zwei Jahre', 'ts'); }
      TREND[r.k].forEach(([j, v]) => { s += S.c(x(j), y(v), eng ? 3.4 : 4.5, r.c, `data-t="${r.name}: ${r.fmt(v)}|${Math.floor(j)}" stroke="var(--bg)" stroke-width="1.2"`); });
      if (r.k === 'trans') NEU.forEach(([j, v, n]) => { s += S.c(x(j), y(v), 5.5, '', `style="fill:var(--bg);stroke:var(--metal);stroke-width:3" data-t="${n}: ${gross(v)} Transistoren|${Math.floor(j)}"`); });
    });
    const ge = 26 + 4 * (H + P) - P;
    s += S.l(x(2005), 14, x(2005), ge, 'l2 dash') + S.t(x(2005) - 6, 26 + H + P + H - 8, eng ? 'ab 2005 flach' : 'um 2005: der Takt stagniert', 'ts en');
    for (let j = 1970; j <= 2020; j += eng ? 20 : 10) s += S.t(x(j), ge + 20, j, 'ts mi');
    B.innerHTML = `<svg viewBox="0 0 ${W} ${ge + 28}" style="width:${W}px" role="img" aria-label="Vier Diagramme mit gemeinsamer Zeitachse von 1970 bis 2026: Transistorzahl wächst durchgehend exponentiell, Takt und Leistung stagnieren ab etwa 2005, die Kernzahl steigt ab dann.">${s}</svg><div class="tip"></div>`;
  };
  const tip = e => { const t = $('.tip', B); if (!t) return; let b = null, d0 = 22; $$('circle[data-t]', B).forEach(c => { const q = c.getBoundingClientRect(), d = Math.hypot(q.x + q.width / 2 - e.clientX, q.y + q.height / 2 - e.clientY); if (d < d0) { d0 = d; b = c; } }); if (!b) { t.style.display = 'none'; return; } const [a, j] = b.dataset.t.split('|'), k = B.getBoundingClientRect(); t.textContent = a + ' (' + j + ')'; t.style.display = 'block'; t.style.left = clamp(e.clientX - k.x + 12, 0, k.width - 215) + 'px'; t.style.top = (e.clientY - k.y + 14) + 'px'; };
  B.addEventListener('pointermove', tip); B.addEventListener('pointerdown', tip); B.addEventListener('pointerleave', () => { const t = $('.tip', B); if (t) t.style.display = 'none'; });
  let w0 = 0; const beob = new ResizeObserver(() => { if (Math.abs(B.clientWidth - w0) > 4) { w0 = B.clientWidth; mal(); } }); beob.observe(B); mal();
});
