kapitel({
  id: 'wafer', teil: 'fertigung', titel: 'Vom Sand zum Wafer zum Schaltkreis',
  frage: 'Wie baut man Milliarden Bauteile gleichzeitig, ohne auch nur eines anzufassen?',
  ziele: ['den Weg vom Quarz zum Einkristall beschreiben', 'die sich wiederholenden Grundschritte benennen', 'Transistor- und Verdrahtungsebenen unterscheiden'],
  html: String.raw`
<h2>Das reinste Material der Welt</h2>
<p>Silizium steckt in fast jedem Gestein, aber nie in reiner Form. Quarz wird mit Kohlenstoff im Lichtbogenofen zu Rohsilizium mit etwa 98 bis 99 Prozent Reinheit reduziert. Für Chips ist das um viele Größenordnungen zu schmutzig.</p>
<p>Deshalb wandelt man es in eine Flüssigkeit um, Trichlorsilan, und destilliert sie. Bei rund 1.000 °C zersetzt sich der Dampf an dünnen Stäben wieder zu Silizium.[q:wacker] Übrig bleibt Polysilizium mit weniger als einem Fremdatom auf eine Milliarde Siliziumatome, bei Spitzenqualitäten noch deutlich weniger.[q:fraunhofersi]</p>
<p>Noch besteht das Material aus vielen kleinen Kristallen. Beim [g:czochralski|Czochralski-Verfahren] taucht ein Impfkristall in die Schmelze (Silizium schmilzt bei 1.414 °C) und wird langsam drehend hochgezogen. Daran wächst ein einziger, meterlanger Kristall. Er wird in Scheiben gesägt und poliert.[q:siltronic] So entsteht der [g:wafer|Wafer], heute meist mit 300 mm Durchmesser und knapp 0,8 mm Dicke. Einer der weltweit größten Hersteller, Siltronic, fertigt auch im sächsischen Freiberg.</p>

<h2>Aufbauen, belichten, abtragen</h2>
<p>Im Reinraum durchläuft der Wafer immer wieder dieselbe Folge: Eine Schicht wird aufgebracht, mit [g:photolack|Fotolack] überzogen, belichtet, entwickelt und geätzt. Danach beginnt die nächste Ebene. Schon ein 16-Mbit-Speicher der 1990er Jahre brauchte rund 400 Prozessschritte und 19 Masken.[q:foell] Heute nennen Hersteller mehr als 300 Schritte für gewöhnliche Chips,[q:st] bei den modernsten Logikprozessen sind es deutlich mehr, und ein Wafer ist mehrere Monate unterwegs.</p>
[lab:prozess]
<p>Zwei Ideen aus diesem Ablauf sind es wert, im Kopf zu bleiben:</p>
<ul><li><b>Selbstjustierung.</b> Bei der [g:implant|Ionenimplantation] dient das fertige Gate selbst als Schablone. Source und Drain liegen dadurch immer genau an seinen Kanten, auch wenn die Belichtung leicht verrutscht ist.</li><li><b>Einebnen.</b> Nach jeder Ebene wird chemisch-mechanisch poliert. Ohne eine völlig glatte Oberfläche ließe sich die nächste Ebene nicht scharf abbilden.</li></ul>

<h2>Zwei Welten auf einem Chip</h2>
<p>Die Transistoren bilden nur die unterste Schicht. Darüber liegen zehn bis zwanzig Ebenen Metall. Ganz unten sind die Leitungen kaum breiter als zwanzig Nanometer, oben mehrere Mikrometer dick, um den Strom zu verteilen.</p>
<p>Lange war Aluminium das Material der Wahl. 1997 zeigte IBM einen vollständigen Prozess mit Kupfer, das besser leitet und widerstandsfähiger gegen das Wandern von Atomen im Stromfluss ist.[q:edelstein1997] Weil sich Kupfer kaum ätzen lässt, dreht man das Verfahren um: Erst werden Gräben in den Isolator geätzt, dann mit Kupfer gefüllt und der Überstand wegpoliert. Diese Damaszener-Technik ist bis heute Standard.</p>
<tief titel="Warum Leitungen zum Problem wurden"><p>Ein kleinerer Transistor schaltet schneller, eine dünnere Leitung wird dagegen langsamer. Ihr Widerstand wächst mit sinkendem Querschnitt, während die Kapazität zu den Nachbarn kaum abnimmt.</p><F note="ρ ist der spezifische Widerstand, l die Länge, A der Querschnitt.">t \propto R \cdot C \quad R = \rho \frac{l}{A}</F><p>Bei sehr feinen Leitungen stoßen Elektronen zusätzlich an Wände und Korngrenzen, der spezifische Widerstand steigt. Lange Strecken unterteilt man deshalb mit Verstärkern. Die Laufzeit quer über einen großen Chip beträgt heute viele Takte, ein Grund für [k:chiplets|Netzwerke auf dem Chip].</p></tief>

<h2>Wer baut Chips?</h2>
[fig:kette]
<p>Die Arbeitsteilung begann mit Carver Mead und Lynn Conway. Ihr Lehrbuch von 1980 beschreibt einfache geometrische Regeln, an die sich ein Entwurf halten muss, ohne die Fabrik zu kennen.[q:mead1980] Damit wurden Entwurfsfirmen ohne eigene Fabrik möglich und Auftragsfertiger, sogenannte [g:foundry|Foundries].</p>
<p>In Layout-Zeichnungen dieser Schule steht Grün für dotiertes Silizium, Rot für das Gate-Material, Blau für Metall und Schwarz für Kontakte. Diese App benutzt dieselben Farben. Eine Norm ist das nicht, manche Firmen vertauschen Rot und Grün.</p>`,
  merke: ['Ein Wafer ist ein einziger Kristall. Alle Chips darauf entstehen gleichzeitig.', 'Fertigung ist Wiederholung: Schicht auftragen, belichten, ätzen, einebnen.', 'Transistoren liegen unten, darüber folgen zehn bis zwanzig Leitungsebenen aus Kupfer.'],
  quiz: [
    { f: 'Warum wird Silizium in Trichlorsilan umgewandelt?', a: ['Um es zu färben', 'Weil sich eine Flüssigkeit durch Destillieren sehr gut reinigen lässt', 'Damit es leitet', 'Um Wafer daraus zu gießen'], r: 1, e: 'Destillation trennt Stoffe nach Siedepunkt. Aus dem gereinigten Dampf scheidet man anschließend wieder Silizium ab.' },
    { f: 'Was bedeutet „selbstjustierend“ bei Source und Drain?', a: ['Das Gate dient beim Implantieren als Maske', 'Ein Roboter richtet den Wafer aus', 'Die Atome wandern von selbst an ihren Platz', 'Die Software korrigiert Fehler'], r: 0, e: 'Unter dem Gate kommt keine Dotierung an. Der Kanal ist dadurch immer exakt so lang wie das Gate.' },
    { f: 'Warum werden Kupferleitungen in vorgeätzte Gräben gefüllt?', a: ['Kupfer ist flüssig', 'Kupfer lässt sich kaum strukturiert ätzen', 'Gräben kühlen besser', 'So spart man Kupfer'], r: 1, e: 'Aluminium konnte man auftragen und wegätzen. Bei Kupfer funktioniert das nicht, daher füllt man Gräben und poliert den Überstand ab.' },
    { f: 'Welche Rolle spielt eine Foundry?', a: ['Sie entwirft Prozessoren', 'Sie fertigt Chips nach fremden Entwürfen', 'Sie verkauft Entwurfssoftware', 'Sie stellt Reinraumkleidung her'], r: 1, e: 'Foundries wie TSMC fertigen im Auftrag. Firmen ohne eigene Fabrik wie NVIDIA oder AMD liefern den Entwurf.' }
  ]
});

kapitel({
  id: 'lithografie', teil: 'fertigung', titel: 'Lithografie: Zeichnen mit Licht',
  frage: 'Wie druckt man Linien, die viel schmaler sind als die Wellenlänge des Lichts?',
  ziele: ['die Auflösung mit der Rayleigh-Formel abschätzen', 'erklären, was eine große numerische Apertur kostet', 'beschreiben, wie EUV-Licht entsteht'],
  html: String.raw`
<h2>Ein Diaprojektor, der verkleinert</h2>
<p>Ein Belichter schickt Licht durch eine [g:maske|Maske] und eine Linse auf den Wafer. Die Linse verkleinert das Bild meist auf ein Viertel. Belichtet wird Feld für Feld, höchstens 26 mal 33 Millimeter auf einmal. Das ist zugleich die größte Fläche, die ein gewöhnlicher Chip haben kann.</p>
<p>An feinen Strukturen wird Licht gebeugt, also in verschiedene Richtungen abgelenkt. Je feiner das Muster, desto stärker. Um ein Bild zu formen, muss die Linse mindestens zwei dieser Strahlen einfangen. Daraus folgt eine Grenze, die Ernst Abbe und Lord Rayleigh schon im 19. Jahrhundert beschrieben haben:</p>
<F note="CD ist die kleinste Linienbreite, λ die Wellenlänge, NA die numerische Apertur der Linse. Der Faktor k₁ fasst alle Kniffe des Verfahrens zusammen und kann bei einer einzelnen Belichtung nicht unter 0,25 fallen.">CD = k_1 \cdot \frac{\lambda}{NA}</F>
[lab:rayleigh]

<h2>Drei Stellschrauben</h2>
<ul><li><b>Kürzere Wellenlänge.</b> Von Quecksilberlampen (436 und 365 nm) über Excimerlaser (248 und 193 nm) zu [g:euv|EUV] mit 13,5 nm.</li><li><b>Größere [g:numap|numerische Apertur].</b> Seit Mitte der 2000er Jahre füllt man Wasser zwischen Linse und Wafer. Damit steigt NA auf 1,35. In Luft wäre bei 1 Schluss.</li><li><b>Kleineres k₁.</b> Schräge Beleuchtung, Phasenmasken und Masken, deren Muster absichtlich verzerrt ist, damit das gedruckte Bild stimmt.</li></ul>
<p>Wenn das alles nicht reicht, belichtet man eine Ebene mehrfach und versetzt. Mit 193-nm-Licht und Vierfachbelichtung entstanden so noch Leitungen der 7-nm-Klasse. Das funktioniert, vervielfacht aber Kosten und Fehlerquellen.</p>
<p>Umsonst ist keine dieser Schrauben. Mit wachsender Apertur schrumpft die Schärfentiefe sogar quadratisch. Bei modernen Anlagen beträgt sie weniger als hundert Nanometer. Der Wafer muss also auf einen Bruchteil davon eben sein und genau in der richtigen Höhe liegen.</p>

<h2>EUV: Licht aus Zinn</h2>
<p>Für 13,5 nm gibt es keine Lampe und keinen gewöhnlichen Laser. Stattdessen fallen in einer Vakuumkammer 50.000-mal je Sekunde winzige Tropfen aus flüssigem Zinn, rund 25 Mikrometer groß. Ein Laserpuls verformt jeden Tropfen zu einem flachen Scheibchen, ein zweiter, viel stärkerer verdampft ihn zu einem Plasma, das das gewünschte Licht aussendet.[q:asmllicht] Der Laser stammt von TRUMPF aus Ditzingen,[q:trumpf] die Spiegeloptik von ZEISS aus Oberkochen. Das Entwicklungsteam erhielt 2020 den Deutschen Zukunftspreis.[q:zukunftspreis]</p>
[fig:euv]
<p>Glas verschluckt EUV-Licht, deshalb besteht die Optik aus Spiegeln mit Dutzenden hauchdünner Schichten. Jeder wirft etwa 70 Prozent zurück. Nach elf Spiegeln sind noch rund 2 Prozent übrig. Darum braucht es eine so starke Quelle, und darum arbeitet ASML daran, die Zahl der Tropfen auf 100.000 je Sekunde zu verdoppeln.[q:heiseeuv]</p>
<p>Seit 2018 läuft EUV in der Serienfertigung.[q:samsung7] Die nächste Gerätegeneration hebt die Apertur von 0,33 auf 0,55 und verbessert die Auflösung von 13 auf 8 nm. Ihre Optik verkleinert in einer Richtung stärker als in der anderen, dadurch halbiert sich das Belichtungsfeld.[q:asmlhna] Erste Produkte mit einzelnen so belichteten Ebenen sind 2026 erschienen.[q:hna2026] TSMC plant seine nächsten Generationen dagegen zunächst ohne diese Geräte.[q:tsmc2026]</p>
<tief titel="Wenn Photonen knapp werden"><p>Ein EUV-Photon trägt 92 Elektronenvolt, rund 14-mal so viel wie eines bei 193 nm. Für dieselbe Energie auf dem Lack kommen also 14-mal weniger Photonen an. Bei sehr kleinen Flächen schwankt ihre Zahl zufällig, etwa wie die ersten Regentropfen auf einem Gehweg. Die Kanten werden rau, gelegentlich fehlt ein ganzes Kontaktloch. Dieses Schrotrauschen lässt sich mit mehr Dosis verringern, was wiederum Durchsatz kostet.</p></tief>`,
  merke: ['Kleinste Linienbreite = k₁ × Wellenlänge ÷ numerische Apertur, mit k₁ nicht unter 0,25.', 'Mehr Apertur bedeutet feinere Bilder, aber viel weniger Schärfentiefe.', 'EUV-Licht entsteht aus verdampften Zinntropfen und läuft im Vakuum über Spiegel.'],
  quiz: [
    { f: 'Welche Linienbreite erreicht ein EUV-Belichter mit NA = 0,33 bei k₁ = 0,32?', typ: 'zahl', r: 13.1, tol: .4, einheit: 'nm', e: '0,32 × 13,5 nm ÷ 0,33 ≈ 13,1 nm. Das entspricht der Angabe des Herstellers.' },
    { f: 'Warum füllt man Wasser zwischen Linse und Wafer?', a: ['Zum Kühlen', 'Damit eine größere numerische Apertur als 1 möglich wird', 'Um Staub zu entfernen', 'Um den Lack zu entwickeln'], r: 1, e: 'Die Apertur hängt vom Brechungsindex des Mediums ab. Mit Wasser (1,44 bei 193 nm) wird NA = 1,35 möglich.' },
    { f: 'Warum arbeitet EUV mit Spiegeln statt mit Linsen?', a: ['Spiegel sind billiger', 'Linsenglas verschluckt Licht dieser Wellenlänge', 'Spiegel vergrößern stärker', 'Linsen wären zu schwer'], r: 1, e: 'Praktisch alle Materialien, auch Luft, absorbieren EUV. Nur Vielschichtspiegel im Vakuum funktionieren.' },
    { f: 'Was passiert mit der Schärfentiefe, wenn die numerische Apertur verdoppelt wird?', a: ['Sie verdoppelt sich', 'Sie bleibt gleich', 'Sie halbiert sich', 'Sie sinkt auf etwa ein Viertel'], r: 3, e: 'Die Schärfentiefe ist proportional zu λ ÷ NA². Doppelte Apertur bedeutet ein Viertel.' },
    { f: 'Welche Grenze setzt das Belichtungsfeld?', a: ['Die maximale Größe eines einzelnen Chips', 'Die Zahl der Metallebenen', 'Den Durchmesser des Wafers', 'Die Höhe der Spannung'], r: 0, e: 'Mehr als 26 × 33 mm werden nicht auf einmal belichtet. Größere Systeme setzt man aus Chiplets zusammen oder verbindet Felder in Sonderverfahren.' }
  ]
});

kapitel({
  id: 'ausbeute', teil: 'fertigung', titel: 'Ausbeute und Kosten',
  frage: 'Warum kostet ein doppelt so großer Chip mehr als doppelt so viel?',
  ziele: ['die Ausbeute mit dem Poisson-Modell berechnen', 'den Einfluss von Chipfläche und Defektdichte abschätzen', 'erklären, warum Hersteller defekte Kerne verkaufen'],
  html: String.raw`
<h2>Zufall auf der Scheibe</h2>
<p>Auch im saubersten Reinraum gelangen winzige Partikel auf den Wafer, Lack reißt ein, eine Bohrung bleibt verstopft. Solche Fehler verteilen sich mehr oder weniger zufällig. Gemessen wird ihre Dichte in Defekten je Quadratzentimeter. Gute, eingefahrene Prozesse liegen bei etwa 0,1.</p>
<p>Trifft ein Defekt eine wichtige Stelle, ist der Chip verloren. Ein großer Chip bietet mehr Trefferfläche als ein kleiner. Nimmt man an, dass Defekte unabhängig voneinander fallen, ergibt die Wahrscheinlichkeitsrechnung für einen fehlerfreien Chip:</p>
<F note="A ist die Chipfläche, D die Defektdichte. Bei A · D = 1 funktionieren nur noch rund 37 Prozent.">Y = \exp(-A \cdot D)</F>
[lab:ausbeute]
<p>Schon 1964 bemerkte Bernard Murphy, dass diese Formel zu pessimistisch ist. Defekte treten gehäuft auf, etwa am Rand oder auf einzelnen Wafern. Ballen sich Fehler auf wenigen Chips, bleiben mehr andere heil. Er mittelte deshalb über schwankende Defektdichten und fand zugleich, dass es eine Chipgröße mit minimalen Kosten je Bauelement gibt.[q:murphy1964]</p>

<h2>Die Rechnung des Herstellers</h2>
<p>Ein Wafer kostet in der Fertigung nahezu gleich viel, egal ob darauf 60 oder 600 Chips liegen. Der Preis eines funktionierenden Chips ist daher ungefähr:</p>
<F>K_{Chip} = \frac{K_{Wafer}}{N_{Chips} \cdot Y}</F>
<p>Wird der Chip doppelt so groß, halbiert sich die Zahl im Nenner, zugleich sinkt die Ausbeute. Außerdem verschneidet man am runden Rand mehr Fläche. Die Kosten wachsen also schneller als die Fläche.</p>

<h2>Aus Ausschuss wird Ware</h2>
<p>Hersteller werfen angeschlagene Chips nicht einfach weg. Drei Verfahren retten sie:</p>
<ul><li><b>Reserve einplanen.</b> Große Speicherblöcke enthalten überzählige Zeilen und Spalten, die defekte ersetzen.</li><li><b>Teile abschalten.</b> Der Grafikchip GH100 besitzt 144 Rechenblöcke, das Produkt H100 nutzt davon 132.[q:hopper] Bis zu zwölf dürfen also defekt sein.</li><li><b>Sortieren.</b> Chips unterscheiden sich in Takt und Stromverbrauch. Nach dem Test werden sie als verschiedene Modelle verkauft.</li></ul>
<p>Noch weiter geht Cerebras: Dort bleibt der ganze Wafer ein einziger Chip mit 900.000 aktiven Kernen.[q:wse3] Defekte Kerne sind unvermeidlich, das Netzwerk leitet Daten einfach um sie herum.</p>
<p>Den entgegengesetzten Weg gehen [g:chiplet|Chiplets]: viele kleine Chips mit hoher Ausbeute, die erst im Gehäuse zusammenfinden. Ob sich das lohnt, kannst du im Kapitel über [k:chiplets|Chiplets] ausrechnen.</p>
<tief titel="Das negativ binomiale Modell"><p>Heute verbreitet ist eine Formel mit einem Häufungsparameter α:</p><F note="Für sehr große α geht die Formel in das Poisson-Modell über, kleine Werte bedeuten starke Häufung. Üblich sind Werte um 2 bis 3.">Y = (1 + \frac{A \cdot D}{\alpha})^{-\alpha}</F><p>Für einen Chip von 800 mm² und D = 0,1 je cm² sagt Poisson 45 Prozent voraus, das negativ binomiale Modell mit α = 3 dagegen 49 Prozent. Je größer der Chip, desto wichtiger wird der Unterschied.</p></tief>
<arbeit q="murphy1964" titel="Die günstigste Chipgröße des Jahres 1964">Murphy berechnete, bei welcher Größe ein Bauelement am wenigsten kostet. Sein Ergebnis für die damalige Technik: Chips mit einer Kantenlänge von etwa einem halben bis anderthalb Millimetern. Bestimmend war die Dichte punktförmiger Defekte. Heute liegt das Optimum bei Flächen, die hundertmal so groß sind.</arbeit>`,
  merke: ['Die Ausbeute fällt exponentiell mit Fläche mal Defektdichte.', 'Kosten je Chip wachsen deshalb schneller als seine Fläche.', 'Redundanz, Abschalten und Sortieren machen aus fehlerhaften Chips verkäufliche.'],
  quiz: [
    { f: 'Ein Chip misst 200 mm² (2 cm²), die Defektdichte beträgt 0,2 je cm². Welche Ausbeute sagt das Poisson-Modell voraus?', typ: 'zahl', r: 67, tol: 1, einheit: '%', e: 'A · D = 2 × 0,2 = 0,4 und exp(−0,4) ≈ 0,67.' },
    { f: 'Warum sind reale Ausbeuten oft besser als das Poisson-Modell?', a: ['Weil Defekte gehäuft auftreten', 'Weil Defekte repariert werden', 'Weil der Wafer rund ist', 'Weil Chips kleiner sind als angegeben'], r: 0, e: 'Wenn mehrere Defekte denselben Chip treffen, bleiben dafür mehr andere verschont.' },
    { f: 'Warum verkauft NVIDIA den GH100 mit 132 statt 144 Rechenblöcken?', a: ['Um Strom zu sparen', 'Damit auch Chips mit einzelnen defekten Blöcken verkauft werden können', 'Weil die Software nicht mehr unterstützt', 'Aus rechtlichen Gründen'], r: 1, e: 'Das Abschalten einzelner Blöcke hebt die nutzbare Ausbeute eines sehr großen Chips erheblich.' },
    { f: 'Was ändert sich an den Kosten eines Wafers, wenn man kleinere Chips darauf belichtet?', a: ['Sie halbieren sich', 'Sie verdoppeln sich', 'Fast nichts', 'Sie sinken mit der Zahl der Chips'], r: 2, e: 'Die Arbeitsschritte betreffen den ganzen Wafer. Billiger wird nur der einzelne Chip, weil mehr und häufiger fehlerfreie entstehen.' }
  ]
});
