kapitel({
  id: 'gatter', teil: 'logik', titel: 'Vom Schalter zum Gatter',
  frage: 'Wie trifft eine Handvoll Transistoren eine logische Entscheidung?',
  ziele: ['NICHT, NAND und NOR aus Transistoren aufbauen', 'jede Funktion auf NAND zurückführen', 'erklären, was eine Standardzelle ist'],
  html: String.raw`
<h2>Null und Eins sind Spannungen</h2>
<p>In einem Chip gibt es keine Ziffern, nur Spannungen. Nahe der Versorgungsspannung bedeutet 1, nahe 0 Volt bedeutet 0. Der Bereich dazwischen ist verboten und wird beim Umschalten möglichst schnell durchquert.</p>
<p>Diese Vergröberung ist der Grund für den Erfolg digitaler Technik.[q:harris2021] Jedes [g:gatter|Gatter] liefert an seinem Ausgang wieder eine saubere 0 oder 1, auch wenn die Eingänge etwas verrauscht waren. Fehler schaukeln sich nicht auf, selbst nach Millionen Stufen nicht.</p>

<h2>Zwei Netze, ein Ausgang</h2>
<p>Jedes [g:cmos|CMOS]-Gatter besteht aus zwei Hälften. Das obere Netz aus p‑Kanal-Transistoren verbindet den Ausgang mit der Versorgung, das untere aus n‑Kanal-Transistoren mit der Masse. Beide sind so gebaut, dass immer genau eines leitet.</p>
[lab:gatter]
<p>Das Muster gilt allgemein: Was unten in Reihe liegt, liegt oben parallel, und umgekehrt. Reihe unten bedeutet, dass alle Eingänge 1 sein müssen, um den Ausgang auf 0 zu ziehen. Das ergibt [g:nand|NAND].</p>

<h2>Ein Baustein für alles</h2>
<p>Aus NAND allein lässt sich jede logische Funktion bauen. Dass sich Schaltungen so umformen lassen, geht auf Shannon zurück.[q:shannon1938] Verbindet man beide Eingänge, erhält man NICHT. Ein NAND mit nachgeschaltetem NICHT ergibt UND. Für ODER hilft eine Regel von Augustus De Morgan:</p>
<F note="Der Strich bedeutet Verneinung, ∧ steht für UND, ∨ für ODER.">A \lor B = \bar{\bar{A} \land \bar{B}}</F>
<p>„A oder B“ bedeutet dasselbe wie „nicht (nicht A und nicht B)“. Der letzte Ausdruck ist ein NAND mit verneinten Eingängen.</p>
<tief titel="Von der Tabelle zur Schaltung"><p>Jede Wahrheitstabelle lässt sich mechanisch in eine Schaltung übersetzen. Für jede Zeile mit Ausgang 1 bildet man ein UND, das genau bei dieser Eingabe anspricht, und verknüpft alle mit ODER. Für XOR sind das zwei Zeilen:</p><F>A \oplus B = (A \land \bar{B}) \lor (\bar{A} \land B)</F><p>Das ist selten die kleinste Lösung. Entwurfsprogramme suchen unter Millionen gleichwertigen Varianten eine, die wenig Fläche, Zeit und Energie braucht. Dieser Schritt heißt Logiksynthese.</p></tief>

<h2>Bausteine von der Stange</h2>
<p>Niemand zeichnet heute Milliarden Transistoren einzeln. Eine Fabrik liefert zu ihrem Prozess eine Bibliothek aus einigen Hundert bis Tausend fertigen [g:stdzelle|Standardzellen]: Inverter, NAND, Flipflops, jeweils in mehreren Stärken. Alle haben dieselbe Höhe und passen wie Ziegel in Reihen.</p>
<p>Entwickler beschreiben das gewünschte Verhalten in einer Hardwaresprache wie Verilog oder VHDL. [g:eda|EDA-Software] übersetzt die Beschreibung in Zellen, ordnet sie an und verlegt kilometerlange Leitungen zwischen ihnen. Auf der dritten Zoomstufe der Startseite siehst du solche Reihen.</p>
<pre><code>// Ein UND-Gatter mit gespeichertem Ergebnis in Verilog
module und_reg(input clk, input a, input b, output reg y);
  always @(posedge clk)
    y &lt;= a &amp; b;
endmodule</code></pre>
<h2>Was ein Gatter kostet</h2>
<p>Zwei Größen beschreiben ein Gatter: seine Laufzeit und seine Schaltenergie. Beide hängen davon ab, was am Ausgang hängt. Jedes angeschlossene Gate und jeder Mikrometer Leitung ist eine Kapazität, die umgeladen werden muss. Ein Gatter, das zehn andere versorgt, ist deshalb langsamer als eines mit nur einem Nachfolger.[q:weste]</p>`,
  merke: ['In jedem CMOS-Gatter leitet entweder das obere oder das untere Netz, nie beide dauerhaft.', 'NAND genügt, um jede digitale Schaltung zu bauen.', 'Chips entstehen aus Standardzellen, die Software platziert und verdrahtet.'],
  quiz: [
    { f: 'Ein NAND-Gatter erhält A = 1 und B = 1. Welcher Pfad leitet?', a: ['Beide p‑Kanal-Transistoren', 'Die Reihe der beiden n‑Kanal-Transistoren', 'Keiner', 'Alle vier Transistoren'], r: 1, e: 'Beide n‑Transistoren leiten und ziehen den Ausgang auf 0. Beide p‑Transistoren sperren.' },
    { f: 'Wie viele Transistoren braucht ein NAND mit zwei Eingängen?', typ: 'zahl', r: 4, tol: .01, einheit: 'Transistoren', e: 'Zwei n‑Kanal-Transistoren in Reihe und zwei p‑Kanal-Transistoren parallel.' },
    { f: 'Wie erhält man aus einem NAND ein NICHT?', a: ['Beide Eingänge verbinden', 'Einen Eingang auf 0 legen', 'Den Ausgang mit der Masse verbinden', 'Es geht nicht'], r: 0, e: 'NICHT(A UND A) = NICHT A. Einen Eingang fest auf 1 zu legen, funktioniert ebenfalls. Mit 0 wäre der Ausgang immer 1.' },
    { f: 'Warum ist ein direktes UND in einer einzigen CMOS-Stufe nicht üblich?', a: ['Es wäre zu groß', 'Eine Stufe aus n‑Transistoren unten und p‑Transistoren oben kehrt das Signal immer um', 'UND ist keine logische Funktion', 'Es bräuchte Röhren'], r: 1, e: 'n‑Transistoren leiten bei 1 und ziehen nach 0. Der Ausgang ist also immer das Gegenteil. Für UND folgt ein Inverter.' },
    { f: 'Welcher Ausdruck ist gleichwertig zu A ODER B?', a: ['NICHT(A UND B)', 'NICHT(NICHT A UND NICHT B)', 'NICHT A ODER NICHT B', 'A UND NICHT B'], r: 1, e: 'Das ist die Regel von De Morgan: Oder ist die Verneinung von „beide nicht“.' }
  ]
});

kapitel({
  id: 'rechnen', teil: 'logik', titel: 'Rechnen mit Gattern',
  frage: 'Wie addiert eine Schaltung zwei Zahlen, und warum ist 0,1 + 0,2 nicht genau 0,3?',
  ziele: ['negative Zahlen im Zweierkomplement darstellen', 'erklären, warum der Übertrag die Addition bremst', 'eine Gleitkommazahl in ihre Teile zerlegen'],
  html: String.raw`
<h2>Schriftlich addieren, nur mit zwei Ziffern</h2>
<p>Im Binärsystem stehen die Stellen für 1, 2, 4, 8 und so weiter. Addiert wird wie in der Schule von rechts nach links, mit Übertrag. Pro Stelle sind drei Bits zu verrechnen: die beiden Ziffern und der Übertrag von rechts. Das erledigt ein [g:volladdierer|Volladdierer].</p>
[fig:volladd]
<p>Reiht man acht davon aneinander, entsteht ein Addierer für acht Bit.</p>
[lab:addierer]
<p>Für negative Zahlen benutzen praktisch alle Rechner das [g:zweierkomplement|Zweierkomplement]. Das oberste Bit zählt dabei negativ, bei acht Bit also −128 statt +128. Der Vorteil: Die Schaltung muss nicht wissen, ob sie mit oder ohne Vorzeichen rechnet. Sie tut in beiden Fällen dasselbe, nur die Deutung unterscheidet sich.</p>

<h2>Wettlauf gegen den Übertrag</h2>
<p>Die Schwäche dieses Addierers: Die oberste Stelle ist erst fertig, wenn der Übertrag alle anderen durchlaufen hat. Bei 64 Bit wären das 64 Stufen, zu langsam für einen Prozessor mit mehreren Gigahertz.</p>
<p>Der Ausweg ist eine Vorausschau. Jede Stelle meldet, ob sie selbst einen Übertrag <i>erzeugt</i> (beide Bits 1) oder einen ankommenden <i>weiterreicht</i> (mindestens ein Bit 1). Diese Meldungen lassen sich für Paare, dann für Vierergruppen, dann für Achtergruppen zusammenfassen. Die Zahl der Stufen wächst nur noch mit dem Logarithmus der Wortbreite.</p>
[lab:praefix]
<arbeit q="kogge1973" titel="Eine Rechenvorschrift für Parallelrechner wird zum Addierer">Kogge und Stone suchten 1973 einen Weg, Rekursionen auf Parallelrechnern wie dem ILLIAC IV auszuwerten, bei denen jeder Wert vom vorigen abhängt. Ihr „rekursives Verdoppeln“ passt genau auf den Übertrag. Der nach ihnen benannte Addierer gehört bis heute zu den schnellsten Bauformen.</arbeit>
<tief titel="Erzeugen und Weiterreichen als Formel"><F>g_i = a_i \land b_i \quad p_i = a_i \lor b_i \quad c_{i+1} = g_i \lor (p_i \land c_i)</F><p>Zwei benachbarte Gruppen, links L und rechts R, verschmelzen zu einer:</p><F note="Diese Verknüpfung ist assoziativ. Deshalb darf man die Klammern beliebig setzen und einen ausgeglichenen Baum bauen.">G = g_L \lor (p_L \land g_R) \quad P = p_L \land p_R</F></tief>
<p>Multiplizieren ist mehrfaches, versetztes Addieren.[q:harris2021] Ein 64-Bit-Multiplizierer erzeugt bis zu 64 Teilprodukte, fasst sie in einem Baum aus Volladdierern zusammen und braucht am Ende eine einzige echte Addition. Trotzdem ist er vielfach größer und energiehungriger als ein Addierer.</p>

<h2>Zahlen mit wanderndem Komma</h2>
<p>Für sehr große und sehr kleine Werte benutzt man [g:gleitkomma|Gleitkommazahlen], die Technik entspricht der wissenschaftlichen Schreibweise. Statt 6,02 · 10²³ speichert der Rechner Vorzeichen, Exponent und Mantisse, allerdings zur Basis 2.</p>
[lab:gleitkomma]
<p>Wie ⅓ im Dezimalsystem hat 0,1 im Binärsystem keine endliche Darstellung. Gespeichert wird die nächstliegende Zahl. Deshalb ergibt 0,1 + 0,2 in den meisten Programmiersprachen 0,30000000000000004. Das ist kein Fehler, sondern Rundung nach festen Regeln. David Goldbergs Aufsatz von 1991 erklärt sie bis heute am gründlichsten.[q:goldberg1991]</p>
<p>Für viele Aufgaben genügt weniger Genauigkeit. Neuronale Netze rechnen inzwischen mit 16 oder sogar 8 Bit.[q:micikevicius2022] Warum das so viel bringt, zeigt das Kapitel über [k:ki|KI-Beschleuniger].</p>`,
  merke: ['Subtrahieren ist Addieren mit umgedrehten Bits und einem zusätzlichen Übertrag.', 'Präfixaddierer brauchen log₂(n) statt n Stufen.', 'Gleitkommazahlen sind fast immer gerundet. Vergleiche sie nie auf exakte Gleichheit.'],
  quiz: [
    { f: 'Welche Zahl ist 1111 1011 im Zweierkomplement mit acht Bit?', typ: 'zahl', r: -5, tol: .01, einheit: '', e: 'Umdrehen ergibt 0000 0100 = 4, plus 1 ergibt 5. Also −5. Oder: −128 + 64 + 32 + 16 + 8 + 2 + 1 = −5.' },
    { f: 'Wie viele Stufen braucht ein Kogge-Stone-Addierer für 64 Bit im Präfixbaum?', typ: 'zahl', r: 6, tol: .01, einheit: 'Stufen', e: 'log₂(64) = 6.' },
    { f: 'Wann reicht eine Stelle einen Übertrag weiter, ohne ihn selbst zu erzeugen?', a: ['Wenn beide Bits 0 sind', 'Wenn genau eines der Bits 1 ist', 'Wenn beide Bits 1 sind', 'Nie'], r: 1, e: 'Bei genau einer 1 ergibt sich mit ankommendem Übertrag eine 2, also entsteht ein neuer Übertrag. Bei zwei Einsen entsteht er in jedem Fall.' },
    { f: 'Warum ist 0,1 als binäre Gleitkommazahl ungenau?', a: ['Weil der Exponent zu klein ist', 'Weil 1/10 im Binärsystem unendlich viele Nachkommastellen hat', 'Weil die Hardware Fehler macht', 'Weil Null nicht darstellbar ist'], r: 1, e: 'Nur Brüche mit einer Zweierpotenz im Nenner sind binär endlich, zum Beispiel 0,5 oder 0,375.' },
    { f: 'Was unterscheidet BF16 von FP16?', a: ['BF16 hat mehr Bits', 'BF16 hat einen größeren Zahlenbereich, aber weniger Genauigkeit', 'BF16 kennt keine negativen Zahlen', 'BF16 ist genauer'], r: 1, e: 'BF16 benutzt 8 Bit für den Exponenten wie FP32 und nur 7 für die Mantisse. FP16 teilt 5 zu 10.' }
  ]
});

kapitel({
  id: 'speicherzellen', teil: 'logik', titel: 'Takt und Speicherzellen',
  frage: 'Wie merkt sich eine Schaltung etwas, und wer gibt den Rhythmus vor?',
  ziele: ['Latch und Flipflop unterscheiden', 'die höchste Taktfrequenz aus Laufzeiten berechnen', 'SRAM, DRAM und Flash nach Aufbau und Einsatz einordnen'],
  html: String.raw`
<h2>Eine Schaltung, die sich selbst zuhört</h2>
<p>Gatter allein haben kein Gedächtnis. Ändert sich der Eingang, ändert sich der Ausgang. Speichern gelingt erst durch Rückkopplung: Zwei Inverter im Kreis bestätigen sich gegenseitig. Steht am ersten eine 1, liefert er 0, der zweite macht daraus wieder 1. Der Zustand hält sich, solange Strom da ist.</p>
<p>Mit zwei zusätzlichen Gattern wird daraus ein [g:latch|Latch], das man gezielt beschreiben kann. Zwei Latches hintereinander, die abwechselnd öffnen, ergeben ein [g:flipflop|Flipflop]. Es wirkt wie eine Schleuse: Niemals sind beide Türen gleichzeitig offen.</p>
[lab:flipflop]

<h2>Warum es einen Takt gibt</h2>
<p>Unterschiedliche Wege durch die Logik dauern unterschiedlich lang. Kurz nach einer Änderung stehen an vielen Stellen falsche Zwischenwerte. Der [g:takt|Takt] löst das Problem mit einer Vereinbarung: Alle Flipflops übernehmen ihre Eingänge im selben Moment, und bis dahin muss sich alles beruhigt haben.</p>
[fig:pfad]
<p>Daraus folgt die wichtigste Ungleichung des Chipentwurfs:</p>
<F note="Von links: Taktperiode, Ausgabezeit des Flipflops, Laufzeit der langsamsten Logik, Setup-Zeit des nächsten Flipflops.">T \ge t_{aus} + t_{Logik} + t_{setup}</F>
<p>Bei 5 Gigahertz dauert ein Takt 200 Pikosekunden. In dieser Zeit schafft ein Signal ungefähr 15 bis 20 Gatterstufen. Licht käme in derselben Zeit gerade sechs Zentimeter weit.</p>
<tief titel="Der Takt als Verbraucher"><p>Das Taktsignal muss Millionen Flipflops nahezu gleichzeitig erreichen und schaltet in jeder Periode zweimal um. Es ist damit das aktivste Signal des Chips und verursacht oft ein Viertel oder mehr der dynamischen Leistung.[q:weste] Entwickler schalten ihn deshalb für untätige Blöcke ab („clock gating“).</p><p>Ankunftsunterschiede zwischen verschiedenen Orten heißen Taktversatz (Skew). Zu frühe Änderungen verletzen die Haltezeit. Dieser Fehler lässt sich nicht durch langsameren Takt beheben und macht den Chip unbrauchbar.</p></tief>

<h2>Drei Arten, sich ein Bit zu merken</h2>
[lab:zellen]
<p>Die Unterschiede erklären den ganzen Aufbau moderner Rechner. [g:sram|SRAM] ist schnell, aber groß, also gibt es davon wenige Megabyte direkt im Prozessor. [g:dram|DRAM] ist dicht, aber langsam und vergesslich, also liegt es als Arbeitsspeicher daneben. [g:flash|Flash] behält die Daten ohne Strom, verträgt aber nur begrenzt viele Schreibvorgänge, also dient es als Massenspeicher.</p>
<p>Die DRAM-Zelle aus einem Transistor und einem Kondensator ließ sich Robert Dennard 1968 patentieren,[q:dennard1968] derselbe, der später die Skalierungsregeln formulierte. Weil die Ladung abfließt, muss jede Zeile spätestens nach einigen Dutzend Millisekunden aufgefrischt werden. Die meisten Zellen halten viel länger. Ein Forschungsteam zeigte, dass man rund drei Viertel aller Auffrischungen sparen kann, wenn man Zeilen nach ihrer Haltezeit sortiert.[q:liu2012]</p>
<p>Flash geht auf eine Idee von Dawon Kahng und Simon Sze von 1967 zurück: Ladung auf einer vollständig isolierten Insel im Gate.[q:kahng1967] Fujio Masuoka machte daraus in den 1980er Jahren bei Toshiba einen blockweise löschbaren Speicher.[q:spectrumflash]</p>
<p>Eine Sorge der Gegenwart: SRAM schrumpft kaum noch mit. Während Logik in jeder Generation dichter wird, ist die Fläche der Speicherzelle zuletzt fast stehen geblieben. Das ist ein Grund, warum Hersteller Caches inzwischen als eigenen Chip auf oder unter den Prozessor stapeln.</p>
<arbeit q="liu2012" titel="Nicht jede Zelle vergisst gleich schnell">Üblicherweise wird jede DRAM-Zeile so oft aufgefrischt, wie es die schwächste braucht. Das Team um Onur Mutlu sortierte die Zeilen nach ihrer Haltezeit in Gruppen. Mit nur 1,25 KB zusätzlichem Speicher für ein System mit 32 GB entfielen in der Simulation 74,6 Prozent der Auffrischungen, die Leistung stieg um 8,6 Prozent.</arbeit>`,
  merke: ['Rückkopplung macht aus Gattern Speicher.', 'Der langsamste Pfad zwischen zwei Flipflops bestimmt den Takt.', 'SRAM: 6 Transistoren, schnell. DRAM: 1 Transistor und Kondensator, dicht. Flash: Ladung hinter Isolator, dauerhaft.'],
  quiz: [
    { f: 'Ausgabezeit 20 ps, Logik 160 ps, Setup 20 ps. Welche Taktfrequenz ist höchstens möglich?', typ: 'zahl', r: 5, tol: .05, einheit: 'GHz', e: '20 + 160 + 20 = 200 ps. Der Kehrwert sind 5 GHz.' },
    { f: 'Wann übernimmt ein Flipflop seinen Eingang?', a: ['Ständig', 'Solange der Takt 1 ist', 'Nur im Moment der Taktflanke', 'Wenn der Eingang wechselt'], r: 2, e: 'Das unterscheidet es vom Latch, das während der ganzen aktiven Phase durchlässig ist.' },
    { f: 'Warum braucht DRAM regelmäßiges Auffrischen?', a: ['Weil die Daten sonst zu alt sind', 'Weil die Ladung im Kondensator langsam abfließt', 'Weil der Transistor altert', 'Weil es aus Germanium besteht'], r: 1, e: 'Winzige Leckströme entladen den Kondensator. Lesen und Zurückschreiben stellt den vollen Pegel wieder her.' },
    { f: 'Welche Speicherart sitzt im Cache eines Prozessors?', a: ['Flash', 'DRAM', 'SRAM', 'Magnetspeicher'], r: 2, e: 'SRAM ist mit normalen Logiktransistoren herstellbar und schnell genug für den Prozessortakt.' }
  ]
});

kapitel({
  id: 'fehler', teil: 'logik', titel: 'Wenn Bits kippen',
  frage: 'Wie bleibt ein Rechner zuverlässig, obwohl seine Bauteile es nicht immer sind?',
  ziele: ['Ursachen für flüchtige Fehler nennen', 'mit einem Hamming-Code einen Fehler finden und beheben', 'erklären, warum Server Speicher mit Fehlerkorrektur nutzen'],
  html: String.raw`
<h2>Ein Teilchen trifft eine Zelle</h2>
<p>Ende der 1970er Jahre geben Speicherchips bei Intel Rätsel auf: Einzelne Bits haben ihren Wert geändert, die Zellen selbst sind aber heil. Timothy May und Murray Woods finden die Ursache. Spuren radioaktiver Stoffe im Gehäusematerial senden Alphateilchen aus. Trifft eines eine Zelle, hinterlässt es genug Ladung, um das Bit umzuwerfen.[q:may1979]</p>
<p>Seitdem werden Gehäuse aus sehr reinen Materialien gefertigt. Heute sind es vor allem Neutronen aus der kosmischen Strahlung, die solche flüchtigen Fehler auslösen. Je kleiner die Ladung einer Zelle, desto weniger braucht es dazu.</p>

<h2>Hammings Einfall</h2>
<p>Richard Hamming ließ an den Bell Labs Berechnungen auf einem Relaisrechner laufen, der bei jedem erkannten Fehler einfach aufgab. Wenn die Maschine merkt, dass etwas nicht stimmt, dachte er, warum findet sie dann nicht heraus, was? 1950 veröffentlichte er die Antwort.[q:hamming1950]</p>
<p>Ein einzelnes Prüfbit, das die Zahl der Einsen gerade macht, verrät nur, <i>dass</i> ein Bit gekippt ist. Mehrere Prüfbits, die jeweils andere Gruppen überwachen, verraten auch, <i>welches</i>.</p>
[lab:hamming]
<p>Je länger das Wort, desto günstiger wird das Verfahren. Für 64 Datenbits genügen 8 Prüfbits, um jeden Einzelfehler zu beheben und jeden Doppelfehler zu erkennen. Speichermodule für Server haben deshalb 72 statt 64 Datenleitungen. Auch Caches, Festplatten, Funkverbindungen und Flash-Speicher verlassen sich auf fehlerkorrigierende Codes, teils auf viel stärkere.</p>
<tief titel="Wie viele Prüfbits braucht man?"><p>Mit r Prüfbits lassen sich 2ʳ Fälle unterscheiden. Es muss einen Fall für jedes mögliche Fehlerbit geben und einen für „alles in Ordnung“:</p><F note="m ist die Zahl der Datenbits. Für m = 64 reicht r = 7. Ein achtes Bit über alles erkennt zusätzlich Doppelfehler.">2^r \ge m + r + 1</F></tief>

<h2>Fehler auf Bestellung</h2>
<p>2014 zeigte eine Gruppe um Onur Mutlu, dass sich Bits sogar absichtlich kippen lassen. Öffnet ein Programm dieselbe Speicherzeile viele Tausend Mal kurz hintereinander, stört das elektrisch die Nachbarzeilen. Von 129 untersuchten Speichermodulen waren 110 betroffen.[q:kim2014] Unter dem Namen Rowhammer wurde daraus ein Angriff: Wer das richtige Bit trifft, kann sich fremde Rechte verschaffen.</p>
<p>Das ist eine unangenehme Lehre. Dichtere Speicher sind nicht nur ein Fertigungsproblem, sie weichen auch die Grenzen auf, auf die sich Software verlässt.</p>

<h2>Prozessoren, die sich verrechnen</h2>
<p>Besonders tückisch sind Fehler, die niemand meldet. 2021 berichtete Facebook von einzelnen Prozessorkernen in seinen Rechenzentren, die bei bestimmten Eingaben falsche Ergebnisse lieferten, ohne jede Fehlermeldung. Entdeckt wurde das erst, weil Dateien verschwanden.[q:dixit2021] Bei Hunderttausenden Servern wird auch sehr Seltenes alltäglich.</p>
<p>Chips altern außerdem. Hohe Ströme verschieben mit der Zeit Metallatome in den Leitungen, und Transistoren schalten nach Jahren im Dauerbetrieb etwas träger. Hersteller planen dafür Reserven bei Takt und Spannung ein.</p>
<arbeit q="hamming1950" titel="Vierzehn Seiten, die ein Fachgebiet begründeten">Hamming führt darin auch den Abstand zweier Codewörter ein: die Zahl der Stellen, an denen sie sich unterscheiden. Beträgt er mindestens drei, lässt sich jeder Einzelfehler beheben, bei vier zusätzlich jeder Doppelfehler erkennen. Dieser „Hamming-Abstand“ wird heute auch in der Genetik und bei der Suche nach ähnlichen Texten benutzt.</arbeit>`,
  merke: ['Strahlung kann einzelne Bits kippen, ohne die Hardware zu beschädigen.', 'Mehrere überlappende Prüfgruppen zeigen genau auf das falsche Bit.', '8 Prüfbits schützen 64 Datenbits: ein Fehler wird behoben, zwei werden erkannt.'],
  quiz: [
    { f: 'Was leistet ein einzelnes Paritätsbit?', a: ['Es behebt einen Fehler', 'Es erkennt eine ungerade Zahl gekippter Bits', 'Es erkennt jeden Fehler', 'Es verschlüsselt die Daten'], r: 1, e: 'Bei einem oder drei gekippten Bits stimmt die Parität nicht mehr. Zwei Fehler heben sich gegenseitig auf.' },
    { f: 'Wie viele Prüfbits braucht ein Hamming-Code mindestens, um in 16 Datenbits einen Fehler zu beheben?', typ: 'zahl', r: 5, tol: .01, einheit: 'Prüfbits', e: '2⁵ = 32 ist mindestens 16 + 5 + 1 = 22. Mit 4 Prüfbits wären es nur 16 Fälle, zu wenig für 21.' },
    { f: 'Was ist Rowhammer?', a: ['Ein Testgerät für Speicher', 'Das Kippen von Bits in Nachbarzeilen durch sehr häufiges Öffnen einer Zeile', 'Eine Kühltechnik', 'Ein Fehler in der Sprungvorhersage'], r: 1, e: 'Die elektrische Störung überträgt sich auf benachbarte Zeilen, noch bevor diese aufgefrischt werden.' },
    { f: 'Warum sind stille Datenfehler gefährlicher als Abstürze?', a: ['Sie verbrauchen mehr Strom', 'Falsche Ergebnisse werden unbemerkt weiterverwendet', 'Sie treten häufiger auf', 'Sie beschädigen die Hardware'], r: 1, e: 'Nach einem Absturz weiß man, dass etwas nicht stimmt. Ein stiller Fehler wandert in Datenbanken und Sicherungskopien.' }
  ]
});

kapitel({
  id: 'entwurf', teil: 'logik', titel: 'Vom Quelltext zum Layout',
  frage: 'Wie entwirft man etwas mit Milliarden Teilen, ohne den Überblick zu verlieren?',
  ziele: ['die Stufen des Chipentwurfs in die richtige Reihenfolge bringen', 'erklären, warum das Prüfen so viel Aufwand macht', 'das Platzierungsproblem beschreiben'],
  html: String.raw`
<h2>Abstraktion in Schichten</h2>
<p>Kein Mensch versteht einen modernen Chip Transistor für Transistor. Beherrschbar wird er durch Ebenen, auf denen man das jeweils Darunterliegende vergessen darf: Architektur, Blöcke, Register, Gatter, Transistoren, Geometrie. Mead und Conway machten daraus Ende der 1970er Jahre eine lehrbare Methode.[q:mead1980]</p>
[fig:ablauf]
<h2>Beschreiben statt zeichnen</h2>
<p>Am Anfang steht heute Quelltext. In Sprachen wie SystemVerilog oder VHDL beschreiben Entwickler, was in jedem Takt von Register zu Register fließt. Das sieht aus wie ein Programm, meint aber etwas anderes: Alle Zeilen existieren gleichzeitig als Hardware.</p>
<p>Ein Syntheseprogramm übersetzt die Beschreibung in [g:stdzelle|Standardzellen]. Es wählt schnelle, große Varianten für kritische Pfade und kleine, sparsame für den Rest.[q:weste]</p>

<h2>Prüfen, prüfen, prüfen</h2>
<p>Software lässt sich nachträglich ausbessern, ein Chip nicht. Ein Maskensatz für moderne Prozesse kostet Millionen, ein neuer Durchlauf Monate. Deshalb fließt oft mehr Arbeit in das Prüfen als in den Entwurf selbst. Simulationen spielen Milliarden Takte durch, formale Verfahren beweisen Eigenschaften mathematisch, und große Entwürfe laufen vorab auf [g:fpga|FPGAs].</p>
<p>Was passiert, wenn trotzdem etwas durchrutscht, zeigte 1994 der Pentium. Der Mathematiker Thomas Nicely bemerkte, dass der Prozessor bei bestimmten Divisionen falsch rechnete. In einer Tabelle, die das Divisionswerk zum Schätzen der nächsten Ziffer benutzt, fehlten laut Intel fünf von 1.066 Einträgen.[q:edelman1997] Eine Untersuchung des Chips unter dem Mikroskop kam 2024 auf sechzehn fehlende Einträge.[q:shirriff2024] Der Umtausch kostete Intel 475 Millionen Dollar.</p>

<h2>Millionen Puzzleteile</h2>
<p>Nun müssen die Zellen einen Platz finden. Eng verbundene sollten nah beieinander liegen, denn lange Leitungen kosten Zeit und Energie. Schon für 48 Zellen auf 64 Plätzen ist die Zahl der Anordnungen 76 Stellen lang. Durchprobieren scheidet aus.</p>
[lab:platzieren]
<p>Das Ausglühen stammt aus einer IBM-Arbeit von 1983. Die Idee kommt aus der Metallurgie: Kühlt man Metall langsam ab, finden die Atome eine geordnete Struktur. Die Autoren führten das Verfahren unter anderem an der Platzierung von Bauelementen vor.[q:kirkpatrick1983] Heutige Programme behandeln Zellen zunächst wie durch Federn verbundene Massen und lösen ein großes Gleichungssystem, das Ausglühen hilft beim Feinschliff.</p>
<p>2021 berichtete Google, dass ein lernendes System die Grobplatzierung großer Blöcke in Stunden statt Monaten erledige.[q:mirhoseini2021] Fachleute wie Igor Markov bezweifeln, dass die Ergebnisse besser sind als die herkömmlicher Programme, und kritisieren fehlende Angaben zur Nachprüfung.[q:markov2023] Die Debatte ist ein gutes Beispiel dafür, wie schwer sich Fortschritte in diesem Feld von außen beurteilen lassen.</p>
<tief titel="Wie man Leitungslänge schätzt"><p>Die genaue Verdrahtung steht beim Platzieren noch nicht fest. Als Näherung dient der halbe Umfang des kleinsten Rechtecks, das alle Anschlüsse eines Netzes umschließt:</p><F note="Bei zwei Anschlüssen ist das genau die Länge eines Weges aus waagerechten und senkrechten Stücken, so wie ihn das Labor zählt.">L = (x_{max} - x_{min}) + (y_{max} - y_{min})</F></tief>

<h2>Bis zum Tape-out</h2>
<p>Zuletzt wird verdrahtet, in zehn und mehr Ebenen, jede mit bevorzugter Richtung. Danach folgen drei Prüfungen, ohne die keine Fabrik den Auftrag annimmt: Hält jeder Pfad die Taktzeit ein? Verletzt keine Form die geometrischen Regeln des Prozesses? Entspricht das gezeichnete Layout noch dem geprüften Schaltplan?</p>
<p>Dann werden die Daten übergeben. Der Moment heißt bis heute [g:tapeout|Tape-out], obwohl längst keine Magnetbänder mehr verschickt werden. Bis der erste Chip auf dem Labortisch liegt, vergehen mehrere Monate.</p>`,
  merke: ['Entwurf heißt, zwischen Ebenen zu übersetzen: Beschreibung, Gatter, Platzierung, Verdrahtung.', 'Prüfen kostet oft mehr Aufwand als Entwerfen, weil Fehler nach der Fertigung nicht mehr zu beheben sind.', 'Platzieren ist ein Suchproblem. Gute Verfahren nehmen zeitweise Verschlechterungen in Kauf.'],
  quiz: [
    { f: 'In welcher Reihenfolge läuft der Entwurf ab?', a: ['Platzieren, Synthese, Beschreibung, Verdrahten', 'Beschreibung, Synthese, Platzieren, Verdrahten', 'Synthese, Beschreibung, Verdrahten, Platzieren', 'Verdrahten, Platzieren, Synthese, Beschreibung'], r: 1, e: 'Erst das Verhalten, dann die Gatter, dann ihr Ort, dann die Leitungen dazwischen. Geprüft wird nach jeder Stufe.' },
    { f: 'Warum akzeptiert simuliertes Ausglühen auch Verschlechterungen?', a: ['Weil es zufällig Fehler macht', 'Um aus örtlichen Sackgassen herauszufinden', 'Um schneller fertig zu werden', 'Weil Leitungslänge unwichtig ist'], r: 1, e: 'Wer nur Verbesserungen zulässt, bleibt im nächstbesten Tal stecken. Mit sinkender „Temperatur“ werden Verschlechterungen immer seltener.' },
    { f: 'Was war die Ursache des Divisionsfehlers im Pentium?', a: ['Ein Alphateilchen', 'Fehlende Einträge in einer Tabelle des Divisionswerks', 'Zu hoher Takt', 'Ein Softwarefehler im Betriebssystem'], r: 1, e: 'Die Tabelle liefert die nächste Quotientenziffer. Bei wenigen Eingaben griff der Prozessor auf leere Einträge zu.' },
    { f: 'Was bedeutet Tape-out?', a: ['Der Chip wird aus dem Gehäuse genommen', 'Die fertigen Entwurfsdaten gehen an die Fertigung', 'Ein Test mit Klebeband', 'Das Ende der Produktion'], r: 1, e: 'Früher wurden die Daten auf Magnetband verschickt. Der Name ist geblieben.' }
  ]
});
