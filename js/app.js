/* App: Navigation, Kapitelansicht, Quiz, Lernkarten, Prüfung, Suche */
{
  const haupt = $('#haupt'), seite = $('#seite'), rahmen = $('#rahmen'), pop = $('#pop');
  const labKap = {}; KAPITEL.forEach(k => { for (const m of k.html.matchAll(/\[lab:([^\]]+)\]/g)) labKap[m[1]] = k; k.labs = [...k.html.matchAll(/\[lab:([^\]]+)\]/g)].map(m => m[1]); const w = k.html.replace(/<[^>]+>/g, ' ').split(/\s+/).length; k.min = Math.round(w / 190 + k.labs.length * 3 + k.quiz.length * .6); });
  const nQ = Object.keys(QUELLEN).length, nL = Object.keys(LABS).length, nF = KAPITEL.reduce((a, k) => a + k.quiz.length, 0);
  const stand = k => { const q = STAND.d.quiz[k.id]; return q && q.best / q.total >= .75 ? 'voll' : STAND.d.gelesen[k.id] || q ? 'halb' : ''; };
  const standText = { voll: 'Quiz bestanden', halb: 'gelesen', '': 'offen' };
  const zitat = id => { const [, j, a, t, o, u] = QUELLEN[id]; return `${a}${j ? ' (' + j + ')' : ''}: <a href="${u}" target="_blank" rel="noopener">${t}</a>. <em>${o}</em>`; };

  /* Kurzbefehle im Kapiteltext auflösen */
  function setze(html, refs) {
    const ref = id => { let i = refs.indexOf(id); if (i < 0) i = refs.push(id) - 1; return `\u2060<a href="#quellen" role="button" class="ref" data-q="${id}" aria-label="Quelle ${i + 1}: ${esc(QUELLEN[id][2])}">[${i + 1}]</a>`; };
    return html
      .replace(/<F(?: note="([^"]*)")?>([\s\S]*?)<\/F>/g, (_, n, f) => `<div class="formel">${TEX(f, true)}${n ? `<small>${n}</small>` : ''}</div>`)
      .replace(/<arbeit q="([^"]+)" titel="([^"]+)">([\s\S]*?)<\/arbeit>/g, (_, q, t, x) => `<div class="arbeit" role="note"><b class="jahr">${QUELLEN[q][1]}</b><div><h3>${t}</h3><p>${x}</p><p class="zit">${zitat(q)} [q:${q}]</p></div></div>`)
      .replace(/<tief titel="([^"]+)">/g, '<details class="tief"><summary>Vertiefung: $1</summary><div>').replace(/<\/tief>/g, '</div></details>')
      .replace(/\[q:([^\]]+)\]/g, (_, l) => l.split(',').map(ref).join(''))
      .replace(/\[g:([^\]|]+)(?:\|([^\]]+))?\]/g, (_, k, t) => `<button type="button" class="term" data-g="${k}">${t || GLOSSAR[k][0]}</button>`)
      .replace(/\[k:([^\]|]+)\|([^\]]+)\]/g, (_, k, t) => `<a href="#kap-${k}">${t}</a>`)
      .replace(/\[lab:([^\]]+)\]/g, (_, n) => `<section class="lab" id="labor-${n}" data-lab="${n}"><header><h3>${LABS[n].titel}</h3><p>${LABS[n].text}</p></header></section>`)
      .replace(/\[fig:([^\]]+)\]/g, (_, n) => `<figure><div class="scroll">${FIG[n][0]()}</div><figcaption>${FIG[n][1]}</figcaption></figure>`);
  }
  function labore(r) { $$('[data-lab]', r).forEach(e => { try { LABS[e.dataset.lab].start(e); } catch (x) { console.error(e.dataset.lab, x); e.insertAdjacentHTML('beforeend', '<p class="hinweis">Dieses Labor konnte nicht starten. Lade die Seite neu.</p>'); } }); }
  const beschrifte = r => $$('table.stapel', r).forEach(t => { const h = $$('thead th', t).map(x => x.textContent); $$('tbody tr', t).forEach(z => [...z.cells].forEach((c, i) => c.dataset.l = h[i])); });

  /* Maskenmuster im Kapitelkopf: rechtwinklige Bahnen auf einem Raster, je Kapitel anders */
  function muster(n) {
    const r = zufall(n * 131), W = 26, H = 16, g = 20; let s = '';
    for (let i = 0; i < 9; i++) { const x = (r() * W | 0) * g; s += `<rect x="${x}" y="0" width="${r() < .5 ? 7 : 12}" height="${H * g}"/>`; }
    for (let i = 0; i < 26; i++) { let x = r() * W | 0, y = r() * H | 0, d = `M${x * g} ${y * g}`; for (let k = 0; k < 3 + r() * 3; k++) { if (k % 2) y = clamp(y + (r() * 9 - 4 | 0), 0, H); else x = clamp(x + (r() * 13 - 6 | 0), 0, W); d += `L${x * g} ${y * g}`; } s += `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${r() < .3 ? 10 : 5}"/><rect x="${x * g - 7}" y="${y * g - 7}" width="14" height="14"/>`; }
    return `<svg class="muster" viewBox="0 0 520 320" preserveAspectRatio="xMaxYMid slice" fill="currentColor" aria-hidden="true">${s}</svg>`;
  }

  /* Seitenleiste */
  function leiste(akt) {
    seite.innerHTML = `<div class="mobil">${$('#top nav').innerHTML}</div>` + TEILE.map(t => `<h2><i style="background:var(--t-${t.id})"></i>${t.name}</h2><ol>${KAPITEL.filter(k => k.teil === t.id).map(k => { const s = stand(k); return `<li><a href="#kap-${k.id}" ${k.id === akt ? 'aria-current="page"' : ''}><span>${k.nr}</span><span>${k.titel}</span><span class="stand ${s}" title="${standText[s]}"><span class="sr">${standText[s]}</span></span></a></li>`; }).join('')}</ol>`).join('');
  }

  /* Quizfragen: gemeinsame Darstellung für Kapitel und Prüfung */
  function frage(q, nr, key, fertig) {
    const f = document.createElement('fieldset'), erg = ok => { const e = document.createElement('p'); e.className = 'erkl'; e.setAttribute('role', 'status'); e.innerHTML = `<b>${ok ? 'Richtig.' : 'Nicht ganz.'}</b> ${q.e}`; f.append(e); fertig(ok); };
    f.innerHTML = `<legend>${nr}. ${q.f}</legend>`;
    if (q.typ === 'zahl') {
      f.insertAdjacentHTML('beforeend', `<form class="zahlfrage"><label class="sr" for="zf-${key}">Antwort als Zahl</label><input type="text" inputmode="decimal" id="zf-${key}" autocomplete="off" placeholder="Zahl eingeben"><span>${q.einheit}</span><button class="btn" type="submit">Prüfen</button></form>`);
      $('form', f).addEventListener('submit', e => { e.preventDefault(); const i = $('input', f), t = i.value.replace(/\s/g, '').replace('−', '-'), v = parseFloat(t.includes(',') ? t.replace(/\./g, '').replace(',', '.') : /^-?\d{1,3}(\.\d{3})+$/.test(t) ? t.replace(/\./g, '') : t); if (Number.isNaN(v)) { i.focus(); return; } i.disabled = $('button', f).disabled = true; const ok = Math.abs(v - q.r) <= q.tol; i.style.borderColor = ok ? 'var(--ok)' : 'var(--bad)'; erg(ok); });
    } else {
      const r = zufall([...key].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7)), ord = q.a.map((_, i) => [r(), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
      f.insertAdjacentHTML('beforeend', `<div class="wahl">${ord.map((i, k) => `<button type="button" data-i="${i}"><b>${'ABCD'[k]}</b><span>${q.a[i]}</span></button>`).join('')}</div>`);
      $('.wahl', f).addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.disabled) return; const ok = +b.dataset.i === q.r; $$('.wahl button', f).forEach(x => { x.disabled = true; if (+x.dataset.i === q.r) x.classList.add('ja'); }); if (!ok) b.classList.add('nein'); erg(ok); });
    }
    return f;
  }

  const SEITEN = {
    start() {
      const w = KAP[STAND.d.letztes], voll = KAPITEL.filter(k => stand(k) === 'voll').length;
      haupt.innerHTML = `<section class="held"><div><div><h1>Chip&shy;architektur von innen</h1><p>Vom einzelnen Atom bis zum KI-Beschleuniger: ${KAPITEL.length} Kapitel erklären, wie Chips entstanden sind, wie sie gebaut werden und wie sie rechnen. In ${nL} Laboren probierst du es selbst aus.</p><div class="reihe">${w ? `<a class="btn" href="#kap-${w.id}">Weiter mit Kapitel ${w.nr}</a><a class="btn leise" href="#kap-ursprung">Von vorn beginnen</a>` : '<a class="btn" href="#kap-ursprung">Mit Kapitel 1 beginnen</a><a class="btn leise" href="#labore">Direkt zu den Laboren</a>'}</div></div><div class="zoomlab" id="zoom"></div></div></section>
      <section class="band" style="padding-bottom:24px"><h2>Lernpfad</h2><p><span>Die sechs Teile bauen aufeinander auf. Wer schon etwas weiß, springt direkt hinein: Jedes Kapitel verweist auf das, was es voraussetzt. ${voll ? `Du hast ${voll} von ${KAPITEL.length} Quizrunden bestanden.` : ''}</span></p></section>
      ${TEILE.map(t => `<section class="teil" style="background:var(--t-${t.id});color:${t.tt}"><div><div><h3>${t.name}</h3><p>${t.text}</p></div><ol>${KAPITEL.filter(k => k.teil === t.id).map(k => { const s = stand(k); return `<li><a href="#kap-${k.id}"><span>${k.nr}</span><b>${k.titel}</b><small>${s ? standText[s] : k.min + ' min'}</small></a></li>`; }).join('')}</ol></div></section>`).join('')}
      <section class="band"><h2>Üben und nachschlagen</h2><div class="werkzeuge"><a href="#labore"><b>Labore</b><span>Alle ${nL} Simulationen auf einen Blick, vom Transistor bis zum systolischen Feld.</span></a><a href="#lernkarten"><b>Lernkarten</b><span>${Object.keys(GLOSSAR).length} Fachbegriffe, wiederholt in wachsenden Abständen.</span></a><a href="#pruefung"><b>Prüfung</b><span>20 zufällige Fragen aus allen Teilen, mit Auswertung deiner Lücken.</span></a><a href="#zeitleiste"><b>Zeitleiste</b><span>${ZEIT.length} Wendepunkte von 1936 bis 2026.</span></a><a href="#glossar"><b>Glossar</b><span>Kurze Erklärungen, verknüpft mit den Kapiteln.</span></a><a href="#quellen"><b>Quellen</b><span>${nQ} Belege, darunter ${Object.values(QUELLEN).filter(q => q[0] === 'p').length} wissenschaftliche Arbeiten.</span></a></div>${STAND.d.letztes ? '<p style="margin-top:2.4em"><button type="button" class="btn leise" id="weg">Lernstand zurücksetzen</button></p>' : ''}</section>`;
      ZOOM.start($('#zoom'));
      const weg = $('#weg'); if (weg) { let sicher = 0; weg.onclick = () => { if (!sicher) { sicher = 1; weg.textContent = 'Wirklich alles löschen? Noch einmal tippen'; setTimeout(() => { sicher = 0; if (weg.isConnected) weg.textContent = 'Lernstand zurücksetzen'; }, 5000); return; } STAND.leeren(); SEITEN.start(); window.scrollTo(0, 0); }; }
    },
    labore() {
      haupt.innerHTML = `<div class="seite"><h1>Labore</h1><p class="vor"><span>Jedes Labor rechnet ein echtes Modell. Welche Vereinfachungen darin stecken, steht jeweils darunter.</span></p><h2>Einstieg</h2><ul class="laborliste"><li><a href="#start"><b>${LABS.zoom.titel}</b><span>Sechs Größenordnungen in einer Fahrt, auf der Startseite.</span></a></li></ul>${TEILE.map(t => `<h2>${t.name}</h2><ul class="laborliste">${KAPITEL.filter(k => k.teil === t.id).flatMap(k => k.labs.map(n => `<li><a href="#labor-${n}"><b>${LABS[n].titel}</b><span>${LABS[n].text.split(/(?<=[.?!])\s/)[0]} Kapitel ${k.nr}.</span></a></li>`)).join('')}</ul>`).join('')}</div>`;
    },
    zeitleiste() {
      haupt.innerHTML = `<div class="seite"><h1>Zeitleiste</h1><p class="vor"><span>${ZEIT.length} Wendepunkte in neun Jahrzehnten. Tippe auf einen Punkt, um zum Eintrag zu springen, oder filtere nach Art.</span></p><div class="buehne" id="zlb" style="margin-top:20px"></div><div style="margin-top:14px">${ctl.seg('art', 'Art', [['', 'Alle'], ...Object.entries(ZART).map(([k, v]) => [k, v[0]])], '')}</div><ol class="zl"></ol></div>`;
      const W = Math.max(300, $('#zlb').clientWidth), A = Object.keys(ZART), eng = W < 600, zh = eng ? 44 : 34, L = eng ? 14 : 112, x = j => L + (j - 1934) / 94 * (W - L - 14); let s = '';
      for (let j = 1940; j <= 2020; j += 20) s += S.l(x(j), 6, x(j), 34 + zh * 4, 'lh') + S.t(x(j), 52 + zh * 4, j, 'ts mi'); const belegt = {};
      A.forEach((a, i) => { const y = 22 + i * zh; s += S.l(L, y, W - 10, y, 'lh') + (eng ? S.t(L, y - 11, ZART[a][0], 'ts') : S.t(L - 12, y + 5, ZART[a][0], 'en ts')); });
      ZEIT.forEach((z, i) => { const y = 22 + A.indexOf(z[1]) * zh, k = z[1] + Math.round(x(z[0]) / 11), n = belegt[k] = (belegt[k] || 0) + 1; s += S.c(x(z[0]) + (n - 1) * 5, y, 7, ZART[z[1]][1] + ' kl', `data-z="${i}" stroke="var(--bg)" stroke-width="2"><title>${z[0]}: ${esc(z[2])}</title></circle`).replace('</circle/>', '</circle>'); });
      $('#zlb').innerHTML = `<svg viewBox="0 0 ${W} ${60 + zh * 4}" style="width:100%;height:auto;display:block" role="img" aria-label="Ereignisse nach Jahr und Art">${s}</svg>`;
      const refs = [], mal = a => { $('.zl').innerHTML = ZEIT.map((z, i) => a && z[1] !== a ? '' : `<li id="z${i}"><span class="j">${z[0]}</span><div><span class="art"><i class="${ZART[z[1]][1]}" style="background:${{ k: 'var(--ink)', d: 'var(--diff)', p: 'var(--poly)', m: 'var(--metal)', i: 'var(--impl)' }[ZART[z[1]][1]]}"></i>${ZART[z[1]][0]}</span><h2>${z[2]}</h2><p>${z[3]} ${z[4].map(q => `<button type="button" class="ref" data-q="${q}" aria-label="Quelle: ${esc(QUELLEN[q][2])}">[${esc(QUELLEN[q][2].split(/,| u\. a\./)[0].replace(/^([A-ZÄÖÜ]\.[- ]?)+/, ''))}]</button>`).join(' ')}</p></div></li>`).join(''); };
      mal(''); $('.seg').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { $$('.seg button').forEach(q => q.setAttribute('aria-pressed', q === b)); mal(b.dataset.v); } });
      $('#zlb').addEventListener('click', e => { const c = e.target.closest('[data-z]'); if (c) { $$('.seg button').forEach((q, i) => q.setAttribute('aria-pressed', i === 0)); mal(''); const li = $('#z' + c.dataset.z); li.scrollIntoView({ block: 'center' }); li.style.background = 'var(--impl-t)'; setTimeout(() => li.style.background = '', 1800); } });
    },
    glossar() {
      haupt.innerHTML = `<div class="seite"><h1>Glossar</h1><p style="margin-top:20px"><label class="sr" for="gl-suche">Glossar durchsuchen</label><input type="search" id="gl-suche" placeholder="Begriff suchen" style="width:min(100%,26rem)"></p><dl class="glossar"></dl></div>`;
      const E = Object.values(GLOSSAR).sort((a, b) => a[0].localeCompare(b[0], 'de')), mal = t => { const L = E.filter(g => (g[0] + ' ' + g[1]).toLowerCase().includes(t)); $('.glossar').innerHTML = L.length ? L.map(g => `<div><dt>${g[0]}</dt><dd>${g[1]} <a href="#kap-${g[2]}">Kapitel ${KAP[g[2]].nr}</a></dd></div>`).join('') : '<p>Kein Begriff passt. Versuche ein kürzeres Wort oder die Suche oben rechts.</p>'; }; mal('');
      $('#gl-suche').addEventListener('input', e => mal(e.target.value.trim().toLowerCase()));
    },
    quellen() {
      const wo = {}; KAPITEL.forEach(k => { for (const m of k.html.matchAll(/(?:\[q:| q=")([^\]"]+)/g)) m[1].split(',').forEach(q => (wo[q] ??= new Set()).add(k.nr)); });
      haupt.innerHTML = `<div class="seite"><h1>Quellen</h1><p class="vor"><span>${nQ} Belege. Titel, Verfasser und Fundstelle wurden im Dezember 2026 per Websuche abgeglichen, die Volltexte dabei nicht alle im Einzelnen gelesen. Zahlen aus Herstellerangaben sind als solche gekennzeichnet und nicht unabhängig geprüft. Allgemeines Lehrbuchwissen stützt sich auf die Lehrbücher.</span></p>${Object.entries(QART).map(([a, n]) => { const L = Object.keys(QUELLEN).filter(q => QUELLEN[q][0] === a).sort((x, y) => (QUELLEN[x][1] || 9999) - (QUELLEN[y][1] || 9999)); return `<h2>${n}</h2><ul class="quellen">${L.map((q, i) => `<li><span>${i + 1}</span><span>${zitat(q)}${wo[q] ? ` <span style="white-space:nowrap">Kapitel ${[...wo[q]].map(k => `<a href="#kap-${KAPITEL[k - 1].id}">${k}</a>`).join(', ')}</span>` : ''}</span></li>`).join('')}</ul>`; }).join('')}<h2>Daten und Bilder</h2><p>Die Messreihen im Labor „${LABS.trend.titel}“ stammen aus dem Datensatz von Karl Rupp (CC BY 4.0), bis 2010 erhoben von M. Horowitz, F. Labonte, O. Shacham, K. Olukotun, L. Hammond und C. Batten. Werte sind gerundet, drei Grafikprozessoren wurden ergänzt. Alle Zeichnungen sind eigens für diese App entstanden und schematisch.</p></div>`;
    },
    lernkarten() {
      const TAGE = [0, 1, 3, 7, 21], z = { teil: '', dreh: false, auf: false }, tag = 864e5; let akt = null, serie = 0;
      const pool = () => Object.keys(GLOSSAR).filter(k => !z.teil || KAP[GLOSSAR[k][2]].teil === z.teil), fach = k => STAND.d.karten[k]?.f || 0, faellig = k => { const c = STAND.d.karten[k]; return !c || c.d <= Date.now(); };
      const naechste = () => { const F = pool().filter(k => faellig(k) && k !== akt), A = F.length ? F : pool().filter(faellig); A.sort((a, b) => (STAND.d.karten[b] ? 1 : 0) - (STAND.d.karten[a] ? 1 : 0) || Math.random() - .5); akt = A[0] || null; z.auf = false; };
      haupt.innerHTML = `<div class="seite"><h1>Lernkarten</h1><p class="vor"><span>Gewusste Begriffe wandern ein Fach weiter und kommen später wieder: nach 1, 3, 7 und 21 Tagen. Nicht gewusste beginnen von vorn.</span></p><div class="reihe" style="margin-top:18px">${ctl.wahl('teil', 'Themen', [['', 'Alle Teile'], ...TEILE.map(t => [t.id, t.name])], '')}<span style="align-self:end">${ctl.haken('dreh', 'Erklärung zuerst zeigen', false)}</span></div><div id="lk"></div></div>`;
      const mal = () => {
        const P = pool(), n = P.filter(faellig).length, F = [1, 2, 3, 4, 5].map(f => P.filter(k => fach(k) === f).length), neu = P.filter(k => !fach(k)).length, mx = Math.max(neu, ...F, 1);
        if (!akt || !P.includes(akt)) naechste(); const g = akt && GLOSSAR[akt];
        $('#lk').innerHTML = (g ? `<button type="button" class="karte" data-b="um">${z.dreh === z.auf ? `<b>${g[0]}</b>` : `<span>${g[1]}</span>`}${z.auf ? `<span>${z.dreh ? '' : ''}</span><small>${z.dreh ? g[1] : g[0]}</small>` : '<small>Tippen oder Leertaste zum Umdrehen</small>'}</button><div class="reihe" style="${z.auf ? '' : 'visibility:hidden'}">${ctl.knopf('ja', 'Gewusst')}${ctl.knopf('nein', 'Nicht gewusst', 1)}<a href="#kap-${g[2]}">Zum Kapitel ${KAP[g[2]].nr}</a></div>` : `<p style="font-size:1.2rem;margin:1.5em 0">Für heute ist alles wiederholt. Die nächsten Karten werden morgen fällig, oder du wählst oben ein anderes Thema.</p>`) + `<p style="margin-top:1.4em">${n} Karten sind jetzt fällig${serie ? `, ${serie} hast du in dieser Sitzung bearbeitet` : ''}.</p><div class="faecher" role="img" aria-label="Verteilung der Karten auf die Fächer">${[neu, ...F].map((v, i) => `<div><b>${v}</b><i style="height:${v / mx * 46}px;${i ? '' : 'background:var(--line)'}"></i>${i ? 'Fach ' + i : 'neu'}</div>`).join('')}</div>`;
      };
      const wert = ok => { if (!akt || !z.auf) return; const k = akt; STAND.aendere(s => { const f = ok ? Math.min(5, (s.karten[k]?.f || 0) + 1) : 1; s.karten[k] = { f, d: Date.now() + (ok ? TAGE[f - 1] * tag + (f === 1 ? 6e5 : 0) : 6e4), z: Date.now() }; }); serie++; naechste(); mal(); };
      const K = { um: () => { z.auf = !z.auf; mal(); $('.karte', haupt)?.focus({ preventScroll: true }); }, ja: () => wert(1), nein: () => wert(0) };
      haupt.firstElementChild.addEventListener('click', e => { const b = e.target.closest('[data-b]'); if (b) K[b.dataset.b](); }); haupt.firstElementChild.addEventListener('change', e => { const k = e.target.dataset.k; if (k) { z[k] = e.target.type === 'checkbox' ? e.target.checked : e.target.value; z.auf = false; mal(); } });
      mal();
    },
    pruefung() {
      haupt.innerHTML = `<div class="seite"><h1>Prüfung</h1><p class="vor"><span>20 Fragen, zufällig aus allen sechs Teilen gezogen. Nach jeder Antwort siehst du die Erklärung, am Ende eine Auswertung nach Themen.</span></p><div id="pr"></div></div>`;
      const los = () => {
        const mische = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]), Q = []; const T = TEILE.map(t => mische(KAPITEL.filter(k => k.teil === t.id).flatMap(k => k.quiz.map((q, i) => ({ q, k, i })))));
        for (let i = 0; Q.length < 20; i++) { const x = T[i % 6].pop(); if (x) Q.push(x); } const R = mische(Q), erg = {}; let i = 0, ok = 0;
        const zeig = () => {
          const P = $('#pr'); if (i >= R.length) {
            STAND.aendere(s => s.pruefung = [...(s.pruefung || []), { z: Date.now(), ok, n: R.length }].slice(-20)); const schwach = Object.values(R.filter(r => !r.ok).reduce((a, r) => (a[r.k.id] = r.k, a), {}));
            P.innerHTML = `<h2>${ok} von ${R.length} richtig</h2><p>${ok >= 17 ? 'Sehr gut. Du beherrschst den Stoff.' : ok >= 12 ? 'Solide Grundlage. Die Lücken stehen unten.' : 'Hier lohnt sich Wiederholung. Beginne mit den unten genannten Kapiteln.'}</p><div class="tab"><table><thead><tr><th>Teil</th><th>Ergebnis</th></tr></thead><tbody>${TEILE.map(t => { const e = erg[t.id]; return e ? `<tr><td>${t.name}</td><td><span style="display:inline-block;width:${e[0] / e[1] * 90}px;height:12px;background:var(--diff)"></span><span style="display:inline-block;width:${(1 - e[0] / e[1]) * 90}px;height:12px;background:var(--panel2)"></span> ${e[0]} von ${e[1]}</td></tr>` : ''; }).join('')}</tbody></table></div>${schwach.length ? `<h3>Diese Kapitel wiederholen</h3><ul>${schwach.sort((a, b) => a.nr - b.nr).map(k => `<li><a href="#kap-${k.id}">${k.nr}. ${k.titel}</a></li>`).join('')}</ul>` : ''}<p>${ctl.knopf('neu', 'Neue Prüfung')}</p>`; return;
          }
          const x = R[i]; P.innerHTML = `<p style="margin:1.4em 0 .8em;font-weight:600">Frage ${i + 1} von ${R.length}, bisher ${ok} richtig</p><div class="quiz"></div>`;
          $('.quiz', P).append(frage(x.q, i + 1, 'p' + x.k.id + x.i, r => { const e = erg[x.k.teil] ??= [0, 0]; e[1]++; if (r) { e[0]++; ok++; } x.ok = r; i++; $('.quiz', P).insertAdjacentHTML('beforeend', `<div class="reihe">${ctl.knopf('weiter', i < R.length ? 'Nächste Frage' : 'Auswertung zeigen')}<a href="#kap-${x.k.id}">Kapitel ${x.k.nr} nachlesen</a></div>`); $('[data-b=weiter]', P).focus({ preventScroll: true }); }));
        };
        $('#pr').onclick = e => { const b = e.target.closest('[data-b]')?.dataset.b; if (b === 'weiter') { zeig(); $('#pr').scrollIntoView({ block: 'nearest' }); } if (b === 'neu') los(); }; zeig();
      };
      const alt = STAND.d.pruefung?.at(-1); $('#pr').innerHTML = `${alt ? `<p style="margin-top:1em">Letztes Ergebnis: ${alt.ok} von ${alt.n} am ${new Date(alt.z).toLocaleDateString('de-DE')}.</p>` : ''}<p style="margin-top:1.4em">${ctl.knopf('los', 'Prüfung beginnen')}</p>`; $('#pr').onclick = e => { if (e.target.closest('[data-b=los]')) los(); };
    }
  };

  function kapitelSeite(k, ziel) {
    const t = TEIL[k.teil], refs = [], html = setze(k.html, refs), v = KAPITEL[k.nr - 2], n = KAPITEL[k.nr];
    haupt.innerHTML = `<article style="--tf:var(--t-${t.id});--tt:${t.tt}"><header class="kapkopf" style="background:var(--t-${t.id});color:${t.tt}">${muster(k.nr)}<div><p class="ort">Kapitel ${k.nr}, ${t.name}, etwa ${k.min} Minuten</p><h1>${k.titel}</h1><p class="frage">${k.frage}</p></div></header><div class="kap"><ul class="ziele" aria-label="Lernziele">${k.ziele.map(z => `<li>Du kannst ${z}.</li>`).join('')}</ul>${html}
      <section class="merke"><h2>Das Wichtigste</h2><ul>${k.merke.map(m => `<li>${m}</li>`).join('')}</ul></section>
      <h2 id="quiz">Teste dein Wissen</h2><div class="quiz"></div><div id="qerg"></div>
      <h2>Quellen dieses Kapitels</h2><ol class="quellen">${refs.map((q, i) => `<li id="q-${q}"><span>${i + 1}</span><span>${zitat(q)}</span></li>`).join('')}</ol>
      <nav class="nachbarn" aria-label="Voriges und nächstes Kapitel">${v ? `<a href="#kap-${v.id}"><small>Zurück</small><b>${v.titel}</b></a>` : ''}${n ? `<a href="#kap-${n.id}"><small>Weiter mit Kapitel ${n.nr}</small><b>${n.titel}</b></a>` : '<a href="#pruefung"><small>Alles gelesen?</small><b>Zur Prüfung</b></a>'}</nav></div></article>`;
    $$('.kap>h2', haupt).forEach((h, i) => { if (!h.id) h.id = 'abschnitt-' + (i + 1); }); labore(haupt); beschrifte(haupt); requestAnimationFrame(() => $$('.buehne,.scroll,pre', haupt).forEach(e => { if (e.scrollWidth > e.clientWidth + 2) { e.tabIndex = 0; if (!e.hasAttribute('role')) { e.setAttribute('role', 'region'); e.setAttribute('aria-label', 'Seitlich verschiebbarer Bereich'); } } }));
    let da = 0, ok = 0; const Q = $('.quiz', haupt), quiz = () => { da = ok = 0; Q.innerHTML = ''; $('#qerg').innerHTML = ''; k.quiz.forEach((q, i) => Q.append(frage(q, i + 1, k.id + i, r => { da++; if (r) ok++; if (da === k.quiz.length) { STAND.aendere(s => { const a = s.quiz[k.id]; s.quiz[k.id] = { best: Math.max(ok, a?.best || 0), total: k.quiz.length, z: Date.now() }; s.gelesen[k.id] = s.gelesen[k.id] || Date.now(); }); $('#qerg').innerHTML = `<div class="reihe"><b style="font-size:1.2rem">${ok} von ${da} richtig.</b> ${ok / da >= .75 ? 'Kapitel bestanden.' : 'Ab drei Vierteln gilt das Kapitel als bestanden.'} ${ctl.knopf('nochmal', 'Quiz wiederholen', 1)}</div>`; $('[data-b=nochmal]', haupt).onclick = quiz; } }))); }; quiz();
    const io = new IntersectionObserver(E => { if (E.some(e => e.isIntersecting)) { io.disconnect(); if (!STAND.d.gelesen[k.id]) STAND.aendere(s => s.gelesen[k.id] = Date.now()); } }); io.observe($('#quiz'));
    if (STAND.d.letztes !== k.id) STAND.aendere(s => s.letztes = k.id);
    if (ziel) requestAnimationFrame(() => $('#' + ziel, haupt)?.scrollIntoView({ behavior: 'auto' }));
  }

  let jetzt = '';
  function route() {
    const h = decodeURIComponent(location.hash.slice(1)) || 'start'; let m; pop.hidden = true; document.body.classList.remove('nav'); $('#menu').setAttribute('aria-expanded', 'false');
    let kap = null, ziel = ''; if ((m = /^kap-([a-z]+)(?:--([a-z0-9-]+))?$/.exec(h)) && KAP[m[1]]) { kap = KAP[m[1]]; ziel = m[2] || ''; } else if ((m = /^labor-([a-z]+)$/.exec(h)) && labKap[m[1]]) { kap = labKap[m[1]]; ziel = h; }
    if (kap && jetzt === kap.id && ziel) { $('#' + ziel, haupt)?.scrollIntoView(); return; }
    rahmen.classList.toggle('mitnav', !!kap); leiste(kap?.id); window.scrollTo({ top: 0, behavior: 'auto' }); jetzt = kap?.id || '';
    const name = kap ? '' : SEITEN[h] ? h : 'start'; if (kap) kapitelSeite(kap, ziel); else SEITEN[name]();
    $$('#top nav a, #seite .mobil a').forEach(a => a.getAttribute('href') === '#' + name ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    document.title = (kap ? kap.titel + ' · ' : name !== 'start' ? $('h1', haupt).textContent + ' · ' : '') + 'Chiparchitektur von innen';
    if (kap) $('[aria-current]', seite)?.scrollIntoView({ block: 'nearest', behavior: 'auto' });
  }

  /* Popover für Glossar und Quellen */
  function zeigPop(b, html) { pop.innerHTML = html; pop.hidden = false; const r = b.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight; pop.style.left = clamp(r.left + r.width / 2 - w / 2, 12, innerWidth - w - 12) + scrollX + 'px'; pop.style.top = (r.bottom + h + 14 > innerHeight && r.top > h + 70 ? r.top - h - 10 : r.bottom + 10) + scrollY + 'px'; pop.von = b; }
  document.addEventListener('click', e => {
    const g = e.target.closest('[data-g]'), q = e.target.closest('.ref[data-q]');
    if (q) e.preventDefault();
    if ((g || q) && !pop.hidden && pop.von === (g || q)) { pop.hidden = true; return; }
    if (g) { const [t, x, k] = GLOSSAR[g.dataset.g]; return zeigPop(g, `<b>${t}</b><p>${x}</p>${k !== jetzt ? `<p><a href="#kap-${k}">Mehr in Kapitel ${KAP[k].nr}: ${KAP[k].titel}</a></p>` : ''}`); }
    if (q) return zeigPop(q, `<p>${zitat(q.dataset.q)}</p><p style="color:var(--ink2);font-size:.95rem">${QART[QUELLEN[q.dataset.q][0]]}</p>`);
    if (!e.target.closest('#pop')) pop.hidden = true;
  });

  /* Suche */
  const dlg = $('#suche'), ein = $('#suchfeld'), nk = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); let idx = null;
  function index() {
    const rein = h => h.replace(/\[(?:q|lab|fig):[^\]]*\]/g, '').replace(/\[(?:g|k):[^\]|]+\|([^\]]+)\]/g, '$1').replace(/\[g:([^\]]+)\]/g, (_, k) => GLOSSAR[k][0]).replace(/<F[\s\S]*?<\/F>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/\s+/g, ' ');
    idx = []; KAPITEL.forEach(k => { idx.push({ t: k.titel, u: '#kap-' + k.id, x: k.frage, a: 'Kapitel ' + k.nr, g: 5 }); const T = k.html.split(/<h2>/).slice(1); T.forEach((s, i) => { const [h, r] = s.split('</h2>'); idx.push({ t: rein(h), u: `#kap-${k.id}--abschnitt-${i + 1}`, x: rein(r), a: 'Abschnitt in „' + k.titel + '“', g: 3 }); }); k.labs.forEach(n => idx.push({ t: LABS[n].titel, u: '#labor-' + n, x: LABS[n].text, a: 'Labor', g: 4 })); });
    Object.values(GLOSSAR).forEach(g => idx.push({ t: g[0], u: '#kap-' + g[2], x: g[1], a: 'Glossar', g: 4 })); ZEIT.forEach(z => idx.push({ t: z[0] + ': ' + z[2], u: '#zeitleiste', x: z[3], a: 'Zeitleiste', g: 2 })); Object.values(QUELLEN).forEach(q => idx.push({ t: q[2] + ': ' + q[3], u: '#quellen', x: '', a: 'Quelle ' + (q[1] || ''), g: 1 }));
  }
  function suche() {
    const w = nk(ein.value).split(/\s+/).filter(Boolean), T = $('#treffer'); if (!w.length) { T.innerHTML = '<li style="padding:4px 12px 10px;color:var(--ink2)">Suche in Kapiteln, Laboren, Glossar, Zeitleiste und Quellen.</li>'; return; } if (!idx) index();
    const R = idx.map(e => { const t = nk(e.t), x = nk(e.x); let p = 0; for (const q of w) { if (t.startsWith(q)) p += 12; else if (t.includes(q)) p += 8; else if (x.includes(q)) p += 2; else return null; } return { e, p: p + e.g }; }).filter(Boolean).sort((a, b) => b.p - a.p).slice(0, 30);
    T.innerHTML = R.length ? R.map(({ e }) => { const i = nk(e.x).indexOf(w[0]), s = Math.max(0, i - 50); return `<li><a href="${e.u}"><b>${esc(e.t)}</b><small>${e.a}${e.x ? ': ' + (s ? '…' : '') + esc(e.x.slice(s, s + 130)) + (e.x.length > s + 130 ? '…' : '') : ''}</small></a></li>`; }).join('') : '<li style="padding:4px 12px 10px">Nichts gefunden. Versuche einen kürzeren oder allgemeineren Begriff.</li>';
  }
  const auf = () => { dlg.showModal(); ein.select(); suche(); };
  $('#suchknopf').addEventListener('click', auf); ein.addEventListener('input', suche);
  $('form', dlg).addEventListener('submit', e => { e.preventDefault(); const a = $('#treffer a'); if (a) { location.hash = a.getAttribute('href'); dlg.close(); } });
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('a,[data-zu]')) dlg.close(); });
  document.addEventListener('keydown', e => { const tippt = /INPUT|TEXTAREA|SELECT/.test(e.target.tagName); if (e.key === 'Escape') { pop.hidden = true; if (document.body.classList.contains('nav')) $('#menu').click(); } if ((e.key === '/' && !tippt) || (e.key === 'k' && (e.metaKey || e.ctrlKey))) { e.preventDefault(); if (!dlg.open) auf(); } });

  $('#menu').addEventListener('click', () => { const a = document.body.classList.toggle('nav'); $('#menu').setAttribute('aria-expanded', a); });
  STAND.beobachte(() => { const s = seite.scrollTop; leiste(jetzt); seite.scrollTop = s; });
  addEventListener('hashchange', route); route();
}
