kapitel({
  id: 'isa', teil: 'prozessor', titel: 'Der Befehlssatz',
  frage: 'In welcher Sprache sprechen Programme mit der Hardware?',
  ziele: ['Befehlssatz und Mikroarchitektur auseinanderhalten', 'RISC und CISC fair vergleichen', 'einen Maschinenbefehl in seine Felder zerlegen'],
  html: String.raw`
<h2>Ein Vertrag, viele Umsetzungen</h2>
<p>Ein Prozessor versteht nur eine begrenzte Liste einfacher Anweisungen: addiere zwei Register, lade ein Wort aus dem Speicher, springe, wenn zwei Werte gleich sind. Diese Liste, dazu die Zahl der [g:register|Register] und die Regeln für Speicherzugriffe, heißt [g:isa|Befehlssatz].</p>
<p>Er ist ein Vertrag zwischen Software und Hardware. Ein Programm für x86 läuft auf Chips von Intel und AMD, auf alten wie auf neuen, obwohl deren Innenleben kaum etwas gemeinsam hat. Dieses Innenleben, also Zahl der Rechenwerke, Größe der Caches oder Länge des Fließbands, ist die [g:mikroarch|Mikroarchitektur].</p>

<h2>Reich oder einfach?</h2>
<p>Bis in die 1970er Jahre galt: Je mächtiger ein Befehl, desto besser. Speicher war teuer, Compiler waren schwach, also sollten einzelne Befehle viel leisten. Solche Architekturen heißen [g:cisc|CISC].</p>
<p>1980 drehen David Patterson und David Ditzel das Argument um. Compiler nutzen die komplizierten Befehle kaum, sie machen aber den ganzen Prozessor langsamer und den Entwurf langwierig. Besser sei ein kleiner Satz einfacher Befehle, die alle gleich lang sind und möglichst in einem Takt laufen.[q:patterson1980] Bei IBM war eine Gruppe um John Cocke unabhängig davon zum selben Schluss gekommen.</p>
<div class="tab scroll" style="--min:600px"><table><caption>Drei Befehlssätze im Vergleich</caption><thead><tr><th>Merkmal</th><th>x86-64</th><th>ARM (AArch64)</th><th>RISC-V (RV64I)</th></tr></thead><tbody>
<tr><td><b>Herkunft</b></td><td>Intel 8086, 1978; 64 Bit von AMD, 2003</td><td>Acorn, 1985; 64 Bit seit 2011</td><td>UC Berkeley, seit 2010</td></tr>
<tr><td><b>Befehlslänge</b></td><td>1 bis 15 Byte</td><td>4 Byte</td><td>4 Byte, optional 2 Byte</td></tr>
<tr><td><b>Allgemeine Register</b></td><td>16</td><td>31</td><td>31 und eine feste Null</td></tr>
<tr><td><b>Rechnen mit Speicherwerten</b></td><td>direkt möglich</td><td>nur über Register</td><td>nur über Register</td></tr>
<tr><td><b>Nutzung</b></td><td>Intel und AMD</td><td>Lizenz von Arm</td><td>offen, ohne Lizenzgebühr</td></tr></tbody></table></div>
<p>Der Streit ist heute weitgehend entschieden, und zwar unentschieden. x86-Prozessoren zerlegen ihre Befehle beim Dekodieren in einfache interne Schritte, sogenannte Mikrooperationen. Eine Messreihe der Universität Wisconsin fand 2013, dass Unterschiede bei Tempo und Energie fast vollständig aus der Mikroarchitektur stammen, nicht aus der Zugehörigkeit zu RISC oder CISC.[q:blem2013] Ein Rest bleibt: Befehle variabler Länge parallel zu dekodieren, kostet mehr Aufwand.</p>

<h2>Ein Befehl unter der Lupe</h2>
<p>RISC-V eignet sich gut zum Lernen, weil der Grundbefehlssatz nur rund 40 Befehle umfasst und öffentlich dokumentiert ist.[q:riscv] Jeder ist 32 Bit lang und in Felder geteilt: [g:opcode|Opcode], Registernummern, Konstante.</p>
[lab:riscv]
<p>Achte auf die Lage der Felder. Die Nummern der Quellregister stehen immer an derselben Stelle. Der Prozessor kann die Register also schon auslesen, während er noch herausfindet, um welchen Befehl es sich handelt. Andrew Waterman begründet in seiner Dissertation viele solcher Entscheidungen, auch die auf den ersten Blick wirre Anordnung der Konstanten.[q:waterman2016]</p>
<tief titel="Was ein Compiler daraus macht"><p>Die Zeile <code>summe += feld[i];</code> wird auf RISC-V zu etwa vier Befehlen, auf x86 zu einem:</p><pre><code># RISC-V                        # x86-64
slli x6, x5, 2    # i × 4       add eax, [rdi + rcx*4]
add  x6, x10, x6  # Adresse
lw   x7, 0(x6)    # laden
add  x8, x8, x7   # addieren</code></pre><p>Intern erledigen beide dieselbe Arbeit: Adresse berechnen, laden, addieren. Der x86-Dekoder spaltet seinen einen Befehl wieder auf.</p></tief>
<tief titel="Was außer Befehlen noch zum Vertrag gehört"><p>Ein Befehlssatz regelt weit mehr als die Liste der Befehle:</p><ul><li><b>Speichermodell:</b> In welcher Reihenfolge sehen andere Kerne meine Schreibvorgänge?</li><li><b>Rechte:</b> Welche Befehle darf nur das Betriebssystem ausführen?</li><li><b>Ausnahmen:</b> Was geschieht bei einer Division durch null oder einem verbotenen Zugriff?</li><li><b>Vektoren:</b> SSE und AVX bei x86, NEON und SVE bei ARM, die V-Erweiterung bei RISC-V. Bei SVE und RISC-V steht die Vektorlänge nicht im Programm. Derselbe Code nutzt schmale wie breite Rechenwerke.</li></ul><p>Nicht festgelegt ist, wie lange ein Befehl dauert. Genau diese Lücke machten sich [k:sprung|Spectre und Meltdown] zunutze.</p></tief>`,
  merke: ['Der Befehlssatz legt fest, was ein Prozessor tut. Die Mikroarchitektur legt fest, wie.', 'RISC heißt: wenige, gleich lange Befehle, Speicherzugriff nur über Laden und Speichern.', 'Heute entscheidet die Mikroarchitektur über Tempo und Verbrauch, kaum noch die Schule des Befehlssatzes.'],
  quiz: [
    { f: 'Was gehört zur Mikroarchitektur und nicht zum Befehlssatz?', a: ['Zahl der Register, die Programme sehen', 'Bedeutung des Befehls add', 'Größe des L2-Caches', 'Kodierung der Befehle'], r: 2, e: 'Programme laufen mit jeder Cachegröße korrekt, nur unterschiedlich schnell. Alles andere ist Teil des Vertrags.' },
    { f: 'Welches Argument trugen Patterson und Ditzel 1980 vor?', a: ['Compiler nutzen komplexe Befehle kaum, sie bremsen aber den ganzen Entwurf', 'Speicher ist zu billig geworden', 'Alle Rechner sollten denselben Befehlssatz haben', 'Programme sollten in Assembler geschrieben werden'], r: 0, e: 'Einfache Befehle erlauben kürzere Takte, einfachere Pipelines und kürzere Entwicklungszeiten.' },
    { f: 'Warum stehen rs1 und rs2 bei RISC-V in allen Formaten an derselben Stelle?', a: ['Das spart Speicher', 'So kann das Lesen der Register beginnen, bevor der Befehl vollständig dekodiert ist', 'Das schreibt eine Norm vor', 'Damit Menschen es besser lesen können'], r: 1, e: 'Feste Positionen sparen Umschalter im Dekoder und Zeit im kritischen Pfad.' },
    { f: 'Wie groß ist die größte positive Konstante im I-Format mit 12 Bit im Zweierkomplement?', typ: 'zahl', r: 2047, tol: .1, einheit: '', e: '2¹¹ − 1 = 2047. Der Bereich reicht von −2048 bis 2047.' }
  ]
});

kapitel({
  id: 'datenpfad', teil: 'prozessor', titel: 'Holen, dekodieren, ausführen',
  frage: 'Was passiert in einem Prozessor bei jedem einzelnen Befehl?',
  ziele: ['die fünf Phasen eines Befehls nennen', 'einem Programm auf Registerebene folgen', 'Laufzeit aus Befehlszahl, CPI und Takt berechnen'],
  html: String.raw`
<h2>Programme sind Daten</h2>
<p>Im Bericht über den Rechner EDVAC beschreibt John von Neumann 1945 einen Aufbau, der bis heute gilt: Rechenwerk, Steuerwerk, Speicher, Ein- und Ausgabe. Der Speicher enthält Befehle und Daten gleichermaßen.[q:neumann1945] An dieser Idee waren auch Presper Eckert und John Mauchly wesentlich beteiligt, genannt wird meist nur von Neumann.</p>
[fig:neumann]

<h2>Fünf Schritte, immer wieder</h2>
<ol><li><b>Holen:</b> Der Befehlszähler enthält die Adresse des nächsten Befehls. Dieser wird aus dem Speicher gelesen.</li><li><b>Dekodieren:</b> Das Steuerwerk erkennt die Art des Befehls. Gleichzeitig werden die Quellregister gelesen.</li><li><b>Ausführen:</b> Die [g:alu|ALU] rechnet, vergleicht oder bildet eine Adresse.</li><li><b>Speicherzugriff:</b> Nur Lade- und Speicherbefehle brauchen diesen Schritt.</li><li><b>Zurückschreiben:</b> Das Ergebnis landet im Zielregister.</li></ol>
<p>Danach zeigt der Befehlszähler auf den nächsten Befehl, bei einem Sprung auf eine andere Stelle. Mehr tut ein Prozessor nicht. Alles, was ein Computer kann, entsteht aus Milliarden solcher Schritte je Sekunde.</p>
[lab:cpu]
<p>Versuche zum Einstieg das Summenprogramm Phase für Phase. Beobachte, wie der Befehl <code>bne</code> den Zähler zurücksetzt und so eine Schleife entsteht. Danach kannst du das Programm verändern: Lass zum Beispiel nur gerade Zahlen addieren.</p>

<h2>Wie schnell ist ein Prozessor?</h2>
<p>Die Laufzeit eines Programms hängt von genau drei Größen ab:</p>
<F note="N ist die Zahl der ausgeführten Befehle, CPI die mittlere Taktzahl je Befehl, f die Taktfrequenz.">T = \frac{N \cdot CPI}{f}</F>
<p>Diese Formel nennen Fachleute das eiserne Gesetz der Prozessorleistung.[q:hp2017] Sie ordnet alle folgenden Kapitel. Der Compiler beeinflusst N, die Mikroarchitektur den [g:cpi|CPI], Schaltungstechnik und Fertigung die Frequenz. Gigahertz allein sagen deshalb wenig aus: Ein Kern mit 3 GHz und einem CPI von 0,25 ist sechsmal so schnell wie einer mit 4 GHz und einem CPI von 2.</p>
<p>Unsere kleine CPU braucht vier bis fünf Takte je Befehl, und die meiste Zeit liegt der Großteil ihrer Schaltung brach. Wie man einen solchen Prozessor Schritt für Schritt aus Gattern aufbaut, zeigen Sarah und David Harris in ihrem Lehrbuch.[q:harris2021] Wie man das ändert, zeigt das nächste Kapitel.</p>
<tief titel="Woher das Steuerwerk weiß, was zu tun ist"><p>Für jeden Befehl müssen Dutzende Steuersignale stimmen: Welches Register liest, was rechnet die ALU, wird geschrieben? Bei einfachen Befehlssätzen erledigt das ein festes Netz aus Gattern.</p><p>Maurice Wilkes schlug 1951 etwas anderes vor. Das Steuerwerk soll selbst wie ein kleiner Computer arbeiten und seine Signale Zeile für Zeile aus einem Speicher lesen.[q:wilkes1953] Dieser Mikrocode machte komplexe Befehle erst bezahlbar. In x86-Prozessoren gibt es ihn bis heute für seltene Befehle, und weil sich ein Teil davon beim Start nachladen lässt, können Hersteller manche Fehler noch beim Kunden beheben.</p></tief>`,
  merke: ['Holen, Dekodieren, Ausführen, Speicher, Zurückschreiben: Dieser Kreislauf ist das ganze Geheimnis.', 'Sprünge verändern den Befehlszähler. Schleifen und Bedingungen bestehen aus nichts anderem.', 'Laufzeit = Befehle × CPI ÷ Taktfrequenz.'],
  quiz: [
    { f: 'Was enthält der Befehlszähler?', a: ['Die Zahl der ausgeführten Befehle', 'Die Adresse des nächsten Befehls', 'Das letzte Ergebnis', 'Die Taktfrequenz'], r: 1, e: 'Der Name ist etwas irreführend. Er zählt nicht, sondern zeigt auf den nächsten Befehl im Speicher.' },
    { f: 'Ein Programm führt 2 Milliarden Befehle aus, der CPI beträgt 0,5, der Takt 4 GHz. Wie viele Sekunden dauert es?', typ: 'zahl', r: .25, tol: .005, einheit: 's', e: '2 · 10⁹ × 0,5 ÷ 4 · 10⁹ = 0,25 Sekunden.' },
    { f: 'Welche Phase braucht ein Befehl wie add nicht?', a: ['Holen', 'Ausführen', 'Speicherzugriff', 'Zurückschreiben'], r: 2, e: 'add arbeitet nur mit Registern. Auf den Datenspeicher greifen bei RISC-V nur Lade- und Speicherbefehle zu.' },
    { f: 'Was ist das Kennzeichen der Von-Neumann-Architektur?', a: ['Zwei Prozessoren', 'Befehle und Daten liegen im selben Speicher', 'Rechnen mit Dezimalzahlen', 'Ein Lochstreifen als Programmspeicher'], r: 1, e: 'Dadurch lassen sich Programme wie Daten laden und verändern. Bei der Z3 kam das Programm noch vom Lochstreifen.' }
  ]
});

kapitel({
  id: 'pipeline', teil: 'prozessor', titel: 'Die Pipeline',
  frage: 'Wie schafft ein Prozessor einen Befehl je Takt, obwohl jeder Befehl fünf Takte braucht?',
  ziele: ['Durchsatz und Latenz unterscheiden', 'Daten- und Steuerhazards erkennen', 'die Wirkung der Weiterleitung erklären'],
  html: String.raw`
<h2>Waschen, trocknen, falten</h2>
<p>Wer vier Körbe Wäsche hat, wartet nicht, bis der erste gewaschen, getrocknet und gefaltet ist. Sobald die Waschmaschine leer ist, kommt der zweite Korb hinein. Jeder einzelne Korb dauert genauso lang wie vorher, aber fertig wird man viel früher.</p>
<p>Genauso arbeitet eine [g:pipeline|Pipeline]. Während der erste Befehl dekodiert wird, holt die erste Stufe schon den zweiten. Im besten Fall ist in jedem Takt ein Befehl fertig.[q:harris2021] Die [g:latenz|Latenz] eines Befehls bleibt gleich, der Durchsatz steigt.</p>
<p>Zudem darf der Takt schneller sein, denn pro Takt ist nur noch ein Fünftel der Arbeit zu erledigen. Für k gleich lange Stufen und viele Befehle nähert sich die Beschleunigung dem Faktor k.</p>
[lab:pipeline]

<h2>Drei Arten von Hindernissen</h2>
<p>Ein Fließband funktioniert nur, solange die Werkstücke nichts miteinander zu tun haben. Befehle haben das oft. Man spricht von [g:hazard|Hazards]:[q:hp2017]</p>
<ul><li><b>Datenhazard:</b> Ein Befehl braucht das Ergebnis eines Vorgängers, das noch nicht im Register steht.</li><li><b>Steuerhazard:</b> Nach einer Verzweigung ist unklar, welcher Befehl als nächster kommt.</li><li><b>Strukturhazard:</b> Zwei Befehle brauchen im selben Takt dieselbe Hardware.</li></ul>
<p>Die einfachste Lösung ist Warten. Besser ist die [g:forwarding|Weiterleitung]: Das Ergebnis liegt am Ausgang des Rechenwerks ja schon vor. Zusätzliche Leitungen führen es direkt zurück an den Eingang. Nur bei Ladebefehlen hilft das nicht vollständig, weil die Daten erst eine Stufe später eintreffen. Gute Compiler ordnen Befehle so um, dass in dieser Lücke etwas Nützliches geschieht. Vergleiche dazu im Labor die beiden Folgen zum Laden.</p>

<h2>Wie tief darf es gehen?</h2>
<p>Mehr Stufen erlauben einen höheren Takt. Um 2000 trieb Intel das mit dem Pentium 4 auf die Spitze, spätere Fassungen hatten 31 Stufen. Doch jede Stufe braucht ein Flipflop, das Zeit und Energie kostet, und jede falsch vermutete Verzweigung wirft mehr Arbeit weg. Allan Hartstein und Thomas Puzak von IBM berechneten 2002, wo das Optimum liegt: Viele Wartetakte und breite Kerne sprechen für kurze Pipelines, gut vorhersagbare Programme für lange.[q:hartstein2002] Heutige Hochleistungskerne liegen meist bei etwa 10 bis 20 Stufen.</p>
<tief titel="Die beste Tiefe abschätzen"><p>Sei t die gesamte Logiklaufzeit, o der Zusatzaufwand je Flipflop, k die Stufenzahl. Der Takt dauert dann t/k + o. Je Befehl kommt eine mittlere Strafe hinzu, die mit k wächst, etwa b · k Takte.</p><F>T_{Befehl} = (1 + b k) \cdot (\frac{t}{k} + o)</F><p>Diese Funktion hat ein Minimum bei:</p><F note="Beispiel: t = 2000 ps, o = 40 ps und b = 0,02 (jeder fünfte Befehl ist ein Sprung, 10 Prozent davon werden falsch vorhergesagt, die Strafe entspricht der Pipelinetiefe). Das ergibt eine beste Tiefe von 50 Stufen. Rechnet man die Leistungsaufnahme mit ein, verschiebt sich das Optimum weit nach unten.">k_{opt} = \sqrt{\frac{t}{b \cdot o}}</F></tief>`,
  merke: ['Eine Pipeline erhöht den Durchsatz, nicht das Tempo eines einzelnen Befehls.', 'Weiterleitung beseitigt die meisten Datenhazards. Nach einem Ladebefehl bleibt ein Wartetakt.', 'Tiefe Pipelines takten höher, zahlen aber bei jeder falschen Vermutung mehr.'],
  quiz: [
    { f: 'Fünf unabhängige Befehle durchlaufen eine fünfstufige Pipeline ohne Wartetakte. Wie viele Takte dauert das?', typ: 'zahl', r: 9, tol: .01, einheit: 'Takte', e: 'Der erste Befehl braucht 5 Takte, jeder weitere kommt einen Takt später: 5 + 4 = 9.' },
    { f: 'Was bewirkt Weiterleitung?', a: ['Sie erhöht die Taktfrequenz', 'Sie reicht ein Ergebnis direkt an den nächsten Befehl, bevor es im Register steht', 'Sie sagt Sprünge voraus', 'Sie sortiert Befehle um'], r: 1, e: 'Zusätzliche Leitungen verbinden die Ausgänge späterer Stufen mit den Eingängen des Rechenwerks.' },
    { f: 'Warum bleibt nach einem Ladebefehl trotz Weiterleitung ein Wartetakt?', a: ['Weil das Register gesperrt ist', 'Weil die Daten erst am Ende der Speicherstufe vorliegen', 'Weil Laden ein Sprung ist', 'Weil der Compiler einen Fehler macht'], r: 1, e: 'Der folgende Befehl müsste zu Beginn seiner Ausführung etwas haben, das erst am Ende dieses Taktes eintrifft.' },
    { f: 'Welcher Hazard entsteht durch eine Verzweigung?', a: ['Datenhazard', 'Strukturhazard', 'Steuerhazard', 'Keiner'], r: 2, e: 'Bis die Bedingung ausgewertet ist, steht der nächste Befehl nicht fest.' }
  ]
});

kapitel({
  id: 'ooo', teil: 'prozessor', titel: 'Superskalar und außer der Reihe',
  frage: 'Wie kann ein Prozessor mehrere Befehle je Takt schaffen, obwohl das Programm nacheinander geschrieben ist?',
  ziele: ['echte und falsche Abhängigkeiten trennen', 'die Rolle von Umbenennung und Reorder Buffer erklären', 'einschätzen, was mehr Breite bringt'],
  html: String.raw`
<h2>Mehr als ein Befehl je Takt</h2>
<p>Eine Pipeline schafft höchstens einen Befehl je Takt. Wer mehr will, braucht mehrere Fließbänder nebeneinander. Solche Prozessoren heißen [g:superskalar|superskalar]. Sie holen und dekodieren mehrere Befehle auf einmal und verteilen sie auf parallele Rechenwerke.</p>
<p>Dabei stoßen sie schnell auf ein Problem: Ein einziger wartender Befehl hält alle nachfolgenden auf. Fehlen Daten im Cache, steht der Kern über hundert Takte still.</p>

<h2>Nicht warten, sondern vorziehen</h2>
<p>Die Lösung hatte Robert Tomasulo schon 1967 bei IBM. Jeder Befehl wartet an einem eigenen Platz auf seine Eingabewerte. Sobald alle da sind, startet er, egal ob ältere Befehle noch hängen. Ergebnisse werden mit einer Kennung über einen gemeinsamen Bus verteilt, wer darauf wartet, greift zu.[q:tomasulo1967]</p>
[lab:ooo]
<p>Das Programm bestimmt nur noch, was voneinander abhängt. Die Reihenfolge ergibt sich aus dem Datenfluss. Man nennt das [g:ooo|Out-of-Order-Ausführung].</p>

<h2>Echte und falsche Abhängigkeiten</h2>
<p>Schalte im Labor die Registerumbenennung ab. Plötzlich muss ein Befehl warten, obwohl er mit den vorherigen inhaltlich nichts zu tun hat. Er benutzt nur zufällig dasselbe Zielregister. Der Befehlssatz bietet wenige Namen, also werden sie ständig wiederverwendet.</p>
<p>Die [g:renaming|Registerumbenennung] gibt jedem neuen Ergebnis einen frischen Speicherplatz aus einem großen Vorrat physischer Register. Damit verschwinden alle Konflikte, die nur am Namen hängen. Übrig bleiben echte Abhängigkeiten: Wer ein Ergebnis braucht, muss darauf warten.</p>

<h2>Chaos innen, Ordnung außen</h2>
<p>Was, wenn ein Befehl durch null teilt, während spätere schon fertig sind? Das Programm darf davon nichts merken. Deshalb trägt der [g:rob|Reorder Buffer] alle Befehle in Programmreihenfolge ein und macht ihre Ergebnisse erst sichtbar, wenn alle älteren abgeschlossen sind. James Smith und Andrew Pleszkun beschrieben dieses Verfahren in den 1980er Jahren.[q:smith1988] Fachleute sprechen von [g:praezise|präzisen Ausnahmen].</p>
[fig:kern]
<p>Kerne dieser Art finden sich seit Mitte der 1990er Jahre in Serie, ein gut dokumentiertes frühes Beispiel ist der MIPS R10000.[q:yeager1996] Seitdem ist vor allem das Fenster gewachsen. AMDs Zen 5 verfolgt bis zu 448 Befehle gleichzeitig,[q:zen5] beim Leistungskern des Apple M1 ergaben Messungen rund 630.[q:m1deep]</p>
<tief titel="Warum nicht noch breiter?"><p>Der Aufwand wächst schneller als der Nutzen. Verdoppelt man die Breite, vervierfachen sich ungefähr die Vergleiche zwischen wartenden Befehlen und die Leitungen für die Weiterleitung. Zugleich enthalten gewöhnliche Programme nur begrenzt viel unabhängige Arbeit.</p><p>Eine alte Faustregel, nach Fred Pollack von Intel benannt, besagt: Die Leistung eines Kerns wächst ungefähr mit der Wurzel seiner Fläche.[q:borkar2011]</p><F note="Doppelte Fläche bringt also nur etwa 40 Prozent mehr Tempo.">Leistung \propto \sqrt{Fläche}</F></tief>
<p>Bleiben trotzdem Rechenwerke frei, kann ein Kern Befehle aus zwei Programmsträngen mischen. Dieses [g:smt|Simultaneous Multithreading] stammt aus Arbeiten der University of Washington[q:tullsen1995] und ist bei Intel als Hyper-Threading bekannt.</p>
<tief titel="Die schwierigste Abhängigkeit: der Speicher"><p>Bei Registern erkennt der Kern Abhängigkeiten an der Nummer im Befehl. Bei Speicherzugriffen geht das nicht, denn die Adresse steht erst fest, wenn sie berechnet ist. Darf ein Ladebefehl einen älteren Speicherbefehl überholen, dessen Adresse noch unbekannt ist?</p><p>Moderne Kerne raten auch hier. Sie lassen den Ladebefehl vor und merken sich seine Adresse. Stellt sich später heraus, dass beide dieselbe Stelle meinten, wird ab dem Ladebefehl alles wiederholt. Eine kleine Tabelle merkt sich, bei welchen Befehlen das schon einmal schiefging.</p></tief>
<arbeit q="colwell1995" titel="Umsortieren für alle">Mit dem Pentium Pro brachte Intel 1995 die Ideen von Tomasulo in den PC. Der Prozessor zerlegt x86-Befehle in einfache Mikrooperationen, sortiert diese um und schließt sie in Programmreihenfolge ab. Der Grundaufbau aus geordnetem Vorderteil, ungeordneter Mitte und geordnetem Abschluss prägt Hochleistungskerne bis heute.</arbeit>`,
  merke: ['Ein Out-of-Order-Kern startet Befehle, sobald ihre Eingaben bereit sind.', 'Umbenennung beseitigt Konflikte, die nur am Registernamen hängen.', 'Der Reorder Buffer stellt nach außen die Programmreihenfolge wieder her.'],
  quiz: [
    { f: 'Zwei Befehle schreiben nacheinander in x1, haben sonst aber nichts miteinander zu tun. Was hilft?', a: ['Weiterleitung', 'Registerumbenennung', 'Ein größerer Cache', 'Ein höherer Takt'], r: 1, e: 'Die Abhängigkeit besteht nur aus dem gemeinsamen Namen. Mit zwei physischen Registern verschwindet sie.' },
    { f: 'Wozu dient der Reorder Buffer?', a: ['Er speichert Sprungziele', 'Er macht Ergebnisse in Programmreihenfolge sichtbar', 'Er erhöht die Taktfrequenz', 'Er sortiert Daten im Speicher'], r: 1, e: 'So bleibt der sichtbare Zustand auch bei Fehlern und falschen Sprungvorhersagen korrekt.' },
    { f: 'Ein Kern bekommt die vierfache Fläche. Welche Leistung ist nach Pollacks Faustregel zu erwarten?', a: ['Die vierfache', 'Die doppelte', 'Die gleiche', 'Die achtfache'], r: 1, e: 'Wurzel aus 4 ist 2. Vier kleine Kerne hätten in der Summe die vierfache Leistung, aber nur für parallele Aufgaben.' },
    { f: 'Welche Abhängigkeit kann auch der beste Out-of-Order-Kern nicht auflösen?', a: ['Zwei Befehle schreiben dasselbe Register', 'Ein Befehl liest ein Register, das ein späterer überschreibt', 'Ein Befehl braucht das Ergebnis eines früheren', 'Zwei Befehle benutzen dieselbe ALU'], r: 2, e: 'Das ist eine echte Datenabhängigkeit. Das Ergebnis muss erst berechnet sein.' }
  ]
});

kapitel({
  id: 'sprung', teil: 'prozessor', titel: 'Sprungvorhersage und Spekulation',
  frage: 'Wie rät ein Prozessor richtig, und was geschieht, wenn er sich irrt?',
  ziele: ['1-Bit-, 2-Bit- und Verlaufsvorhersage vergleichen', 'die Kosten falscher Vorhersagen abschätzen', 'das Prinzip von Spectre erklären'],
  html: String.raw`
<h2>Eine Weggabelung alle fünf Befehle</h2>
<p>In typischen Programmen ist etwa jeder fünfte Befehl ein Sprung. Ob er genommen wird, steht erst nach mehreren Stufen fest, bei modernen Kernen nach 10 bis 20 Takten. Würde der Prozessor jedes Mal warten, wäre der größte Teil seiner Rechenkraft verloren.</p>
<p>Also rät er und arbeitet auf Verdacht weiter. Lag er richtig, hat er keine Zeit verloren. Lag er falsch, verwirft er alles, was nach dem Sprung kam. Diese [g:spekulation|spekulative Ausführung] lohnt sich nur, wenn die Treffer deutlich überwiegen.</p>
[lab:sprung]

<h2>Vom Zähler zum Gedächtnis</h2>
<p>James Smith verglich 1981 verschiedene Strategien und kam auf eine bestechend einfache: einen Zähler mit zwei Bit je Sprung.[q:smith1981] Er ändert seine Meinung erst nach zwei Irrtümern in Folge und übersteht so das Ende einer Schleife, ohne umzulernen.</p>
<p>Der nächste Fortschritt kam mit der Einsicht, dass Sprünge zusammenhängen. Tse-Yu Yeh und Yale Patt nutzten 1991 den Verlauf der letzten Ergebnisse als Schlüssel für eine zweite Tabelle.[q:yeh1991] Scott McFarling verknüpfte 1993 diesen Verlauf per XOR mit der Adresse des Sprungs und ließ mehrere Verfahren gegeneinander antreten.[q:mcfarling1993]</p>
<p>Heutige Vorhersager folgen meist dem TAGE-Prinzip von André Seznec und Pierre Michaud: mehrere Tabellen mit immer längeren Verläufen, von denen die längste passende gewinnt.[q:seznec2006] In vielen Programmen liegen über 95 Prozent der Vorhersagen richtig, oft sogar 99.</p>
<tief titel="Was ein Prozentpunkt wert ist"><p>Angenommen, jeder fünfte Befehl ist ein Sprung, eine falsche Vorhersage kostet 18 Takte, und ohne Irrtümer schafft der Kern 4 Befehle je Takt.</p><F note="m ist der Anteil falscher Vorhersagen.">CPI = 0,25 + 0,2 \cdot m \cdot 18</F><p>Bei m = 5 % ergibt sich 0,43, bei m = 1 % nur 0,286. Vier Prozentpunkte bessere Vorhersage machen den Prozessor also um die Hälfte schneller. Kein Wunder, dass Hersteller ihre Verfahren geheim halten.</p></tief>

<h2>Wenn Raten Spuren hinterlässt</h2>
<p>Verworfene Befehle verändern keine Register und keinen Speicher. Lange galt deshalb: Falsche Spekulation ist unsichtbar. 2018 zeigten mehrere Forschungsgruppen, unter anderem an der TU Graz, dass das nicht stimmt. Auch ein verworfener Ladebefehl holt Daten in den [g:cache|Cache], und das lässt sich messen.[q:kocher2019]</p>
[fig:spectre]
<p>Spectre nutzt die Sprungvorhersage selbst. Der verwandte Angriff Meltdown nutzte aus, dass manche Prozessoren die Zugriffsrechte erst beim Abschluss eines Befehls prüften, sodass Programme den Speicher des Betriebssystems lesen konnten.[q:lipp2018]</p>
<p>Meltdown ließ sich in neuen Chips beheben. Spectre ist schwieriger, weil es an einem Grundprinzip schneller Prozessoren hängt. Bis heute wirken mehrere Schutzmaßnahmen in Hardware, Compiler und Betriebssystem zusammen. Der Fall veränderte das Fach: Der Befehlssatz beschreibt offenbar nicht alles, was ein Prozessor preisgibt.</p>`,
  merke: ['Prozessoren raten den Ausgang von Sprüngen und arbeiten auf Verdacht weiter.', 'Gute Vorhersager nutzen den Verlauf vieler früherer Sprünge.', 'Verworfene Befehle hinterlassen messbare Spuren im Cache. Darauf beruhen Spectre und Meltdown.'],
  quiz: [
    { f: 'Eine Schleife läuft wiederholt mit zehn Runden. Wie oft irrt sich ein eingeschwungener 2-Bit-Zähler je Schleifendurchlauf?', typ: 'zahl', r: 1, tol: .01, einheit: 'Mal', e: 'Nur am Ende. Danach steht er auf „eher ja“ und sagt den nächsten Einstieg wieder richtig voraus.' },
    { f: 'Warum versagt der 1-Bit-Vorhersager bei streng abwechselnden Sprüngen?', a: ['Er sagt immer das Ergebnis vom letzten Mal voraus, und das ist jedes Mal falsch', 'Er kann nur „springen“ vorhersagen', 'Er ist zu langsam', 'Er braucht zu viel Speicher'], r: 0, e: 'Bei strengem Wechsel ist „wie beim letzten Mal“ immer die falsche Antwort.' },
    { f: 'Was verrät bei Spectre das Geheimnis?', a: ['Ein Register, das nicht gelöscht wurde', 'Der Stromverbrauch des Bildschirms', 'Unterschiedliche Zugriffszeiten auf Cachezeilen', 'Eine Fehlermeldung'], r: 2, e: 'Welche Cachezeile geladen wurde, hängt vom geheimen Wert ab. Der Angreifer misst, welche schnell antwortet.' },
    { f: 'Warum lässt sich Spectre schwerer beheben als Meltdown?', a: ['Weil es jünger ist', 'Weil es die Sprungvorhersage selbst ausnutzt, auf die schnelle Prozessoren angewiesen sind', 'Weil es nur Server betrifft', 'Weil der Quellcode fehlt'], r: 1, e: 'Meltdown beruhte auf einer zu späten Rechteprüfung. Spectre beruht auf erwünschtem Verhalten.' }
  ]
});

kapitel({
  id: 'cache', teil: 'prozessor', titel: 'Speicherhierarchie und Caches',
  frage: 'Wie täuscht man einem Prozessor einen Speicher vor, der zugleich riesig und schnell ist?',
  ziele: ['zeitliche und räumliche Lokalität erkennen', 'die mittlere Zugriffszeit berechnen', 'cachefreundlichen Code schreiben'],
  html: String.raw`
<h2>Die Mauer</h2>
<p>1995 veröffentlichen William Wulf und Sally McKee eine kurze Notiz mit einer unbequemen Rechnung. Prozessoren werden jedes Jahr viel schneller, Speicher kaum. Irgendwann wartet der Prozessor nur noch.[q:wulf1995] Sie nennen das [g:memorywall|Memory Wall].</p>
<p>Das Problem ist physikalischer Natur: Große Speicher sind langsam, weil Signale weitere Wege zurücklegen und mehr Zellen an einer Leitung hängen. Schnelle Speicher sind klein.</p>
[lab:latenz]

<h2>Lokalität rettet die Lage</h2>
<p>Programme greifen nicht wahllos zu. Was gerade benutzt wurde, wird bald wieder gebraucht (zeitliche [g:lokalitaet|Lokalität]), und seine Nachbarn ebenso (räumliche Lokalität). Maurice Wilkes schlug deshalb 1965 vor, einem großen langsamen Speicher einen kleinen schnellen vorzuschalten, der automatisch das Nötige vorhält.[q:wilkes1965]</p>
<p>Heutige Prozessoren besitzen drei Stufen: L1 mit einigen Dutzend Kilobyte, L2 mit ein bis drei Megabyte je Kern, L3 mit Dutzenden Megabyte für alle gemeinsam. Beim Kern Zen 4 liefert L1 nach 4 Takten, L2 nach 14.[q:cc_zen4] Findet sich nichts, kostet der Gang zum Arbeitsspeicher mehrere Hundert Takte.</p>
<F note="Beispiel: 4 Takte bei Treffer, 5 Prozent Fehlschläge, 200 Takte Strafe ergeben im Mittel 14 Takte. Halbiert man die Fehlschläge, sind es 9.">t_{mittel} = t_{Treffer} + m \cdot t_{Strafe}</F>

<h2>Wohin mit einem Block?</h2>
<p>Ein Cache verwaltet keine einzelnen Bytes, sondern [g:cachezeile|Zeilen] von meist 64 Byte. Aus der Adresse ergibt sich, in welchem Satz eine Zeile liegen darf. Innerhalb des Satzes gibt es mehrere Wege. Ein Cache mit nur einem Weg ist einfach und schnell, aber anfällig für Zusammenstöße.</p>
[lab:cache]
<p>Mark Hill schlug vor, Fehlschläge in drei Gruppen zu ordnen: unvermeidbare Erstzugriffe, fehlende Kapazität und Konflikte durch zu wenige Wege. Mit Alan Jay Smith untersuchte er systematisch, was zusätzliche Wege bringen.[q:hill1989] Gegen Konflikte erfand Norman Jouppi 1990 einen winzigen Zusatzspeicher für gerade verdrängte Zeilen und dazu Puffer, die benachbarte Zeilen vorausladen.[q:jouppi1990] Solches [g:prefetch|Prefetching] steckt heute in jedem Prozessor.</p>

<h2>Derselbe Code, zehnmal schneller</h2>
<p>Die beiden Schleifen tun dasselbe. Bei großen Tabellen ist die erste trotzdem um ein Vielfaches schneller, weil sie jede geladene Cachezeile vollständig ausnutzt:</p>
<pre><code>for (i = 0; i &lt; n; i++)          for (j = 0; j &lt; n; j++)
  for (j = 0; j &lt; n; j++)          for (i = 0; i &lt; n; i++)
    summe += a[i][j];                summe += a[i][j];
// zeilenweise                    // spaltenweise</code></pre>
<p>Wer solche Effekte im Detail verstehen will, findet in Ulrich Dreppers langem Aufsatz „What Every Programmer Should Know About Memory“ Messungen zu jedem Aspekt.[q:drepper2007]</p>

<h2>Adressen, die es nicht gibt</h2>
<p>Jedes Programm glaubt, den ganzen Speicher für sich zu haben. Seine [g:adressraum|virtuellen Adressen] werden bei jedem Zugriff in echte übersetzt, in Blöcken von meist 4 Kilobyte. Die Tabelle dafür liegt selbst im Speicher. Ein eigener kleiner Cache, der [g:tlb|TLB], merkt sich die letzten Übersetzungen.</p>
[fig:seiten]
<p>Diese Zwischenschicht trennt Programme voneinander und erlaubt dem Betriebssystem, Speicher beliebig zu verteilen.</p>
<tief titel="Eine Adresse zerlegen"><p>Ein L1-Cache mit 32 KB, 64 Byte je Zeile und 8 Wegen hat 32.768 ÷ 64 = 512 Zeilen und 512 ÷ 8 = 64 Sätze. Die unteren 6 Bit der Adresse wählen das Byte, die nächsten 6 den Satz, der Rest ist die Kennung zum Vergleichen.</p><p>Die 12 unteren Bits bleiben bei der Übersetzung von 4-KB-Seiten unverändert. Der Cache kann den Satz also schon auslesen, während der TLB noch übersetzt. Das erklärt, warum L1-Caches so lange bei 32 KB blieben: Mehr Kapazität verlangt dann mehr Wege.</p></tief>
<tief titel="Schreiben und Verdrängen"><p>Beim Schreiben gibt es zwei Strategien. <b>Durchschreiben</b> aktualisiert Cache und Speicher zugleich, das ist einfach, belastet aber den Bus. <b>Zurückschreiben</b> ändert nur den Cache und markiert die Zeile als geändert. Erst wenn sie verdrängt wird, geht sie in den Speicher. So arbeiten heute fast alle Prozessoren.</p><p>Ist ein Satz voll, muss eine Zeile weichen. Am besten wäre die, die am längsten nicht mehr gebraucht wird, doch die Zukunft ist unbekannt. LRU wirft stattdessen die am längsten unbenutzte hinaus. Bei vielen Wegen ist die Buchführung dafür zu teuer, deshalb verwenden große Caches Näherungen.</p></tief>
<arbeit q="wulf1995" titel="Fünf Seiten Unbehagen">Wulf und McKee rechnen mit einem beinahe perfekten Cache, der 99,8 Prozent aller Zugriffe abfängt. Bei der damaligen Entwicklung würde ein Prozessor trotzdem nach elf bis zwölf Jahren überwiegend auf den Speicher warten, bei 90 Prozent Trefferquote schon nach fünf. Ganz so schlimm kam es nicht: Größere Caches, Vorausladen und ab 2005 stagnierende Taktfrequenzen haben die Lücke gebremst.</arbeit>`,
  merke: ['Caches funktionieren, weil Programme Lokalität besitzen.', 'Mittlere Zugriffszeit = Trefferzeit + Fehlschlagquote × Strafe.', 'Die Reihenfolge der Zugriffe kann wichtiger sein als die Zahl der Rechenschritte.'],
  quiz: [
    { f: 'Trefferzeit 4 Takte, Fehlschlagquote 3 %, Strafe 200 Takte. Wie hoch ist die mittlere Zugriffszeit?', typ: 'zahl', r: 10, tol: .05, einheit: 'Takte', e: '4 + 0,03 × 200 = 10 Takte.' },
    { f: 'Ein Programm liest ein Feld von vorn nach hinten. Welche Eigenschaft nutzt der Cache?', a: ['Zeitliche Lokalität', 'Räumliche Lokalität', 'Assoziativität', 'Kohärenz'], r: 1, e: 'Mit dem ersten Element werden seine Nachbarn gleich mitgeladen.' },
    { f: 'Zwei Variablen verdrängen sich ständig gegenseitig, obwohl der Cache fast leer ist. Was hilft?', a: ['Mehr Wege je Satz', 'Kürzere Cachezeilen', 'Ein höherer Takt', 'Mehr Arbeitsspeicher'], r: 0, e: 'Beide liegen im selben Satz. Das ist ein Konfliktfehlschlag, mehr Wege schaffen Platz für beide.' },
    { f: 'Ein Cache hat 64 KB, 64 Byte je Zeile und 4 Wege. Wie viele Sätze sind das?', typ: 'zahl', r: 256, tol: .1, einheit: 'Sätze', e: '65.536 ÷ 64 = 1.024 Zeilen, geteilt durch 4 Wege ergibt 256 Sätze.' },
    { f: 'Was speichert der TLB?', a: ['Die letzten Rechenergebnisse', 'Die letzten Adressübersetzungen', 'Sprungziele', 'Gelöschte Dateien'], r: 1, e: 'Ohne ihn bräuchte jeder Speicherzugriff mehrere zusätzliche Zugriffe auf die Seitentabelle.' }
  ]
});

kapitel({
  id: 'betrieb', teil: 'prozessor', titel: 'Betriebssystem und Außenwelt',
  frage: 'Wie teilen sich viele Programme einen Prozessor, ohne sich gegenseitig zu stören?',
  ziele: ['Benutzer- und Systemmodus unterscheiden', 'den Ablauf einer Unterbrechung beschreiben', 'erklären, warum Geräte ihre Daten selbst in den Speicher schreiben'],
  html: String.raw`
<h2>Zwei Sorten von Befehlen</h2>
<p>Ein Programm soll rechnen dürfen, aber nicht den Speicher anderer Programme lesen oder die Festplatte löschen. Darauf zu vertrauen, dass sich alle benehmen, reicht nicht. Der Schutz steckt in der Hardware.</p>
<p>Jeder Prozessor kennt mindestens zwei Betriebsarten. Im Benutzermodus sind bestimmte Befehle verboten, etwa das Ändern der Seitentabellen. Im Systemmodus, in dem der Kern des Betriebssystems läuft, sind sie erlaubt. RISC-V unterscheidet drei Stufen, x86 vier sogenannte Ringe, von denen meist nur zwei benutzt werden.</p>
<p>Braucht ein Programm eine Datei, bittet es darum. Ein besonderer Befehl, bei RISC-V <code>ecall</code>, wechselt in den Systemmodus, springt aber an eine Adresse, die das Betriebssystem festgelegt hat. Das Programm kann also anklopfen, aber nicht bestimmen, welche Tür aufgeht.</p>

<h2>Auf die Schulter tippen</h2>
<p>Drückst du eine Taste, soll der Rechner sofort reagieren, obwohl er gerade etwas anderes tut. Dafür gibt es Unterbrechungen, englisch Interrupts. Ein Gerät legt ein Signal an, und der Prozessor schiebt zwischen zwei Befehlen einen Umweg ein:</p>
[fig:unterbrechung]
<p>Das unterbrochene Programm merkt davon nichts, außer dass etwas Zeit vergangen ist. Damit das bei einem Kern gelingt, der Hunderte Befehle durcheinander bearbeitet, muss er die Wirkung eines sauberen Schnitts herstellen. Hier zahlt sich der [g:rob|Reorder Buffer] aus: Er weiß genau, welche Befehle schon gelten und welche nicht.[q:smith1988]</p>

<h2>Die Illusion der Gleichzeitigkeit</h2>
<p>Eine der wichtigsten Unterbrechungen kommt von einer Uhr. Viele Male je Sekunde erhält das Betriebssystem so die Kontrolle zurück und kann entscheiden, welches Programm als Nächstes an der Reihe ist. Es sichert alle Register des einen, lädt die des anderen und kehrt zurück. Der Wechsel dauert einige Mikrosekunden. Teurer sind oft die Folgen: Caches und TLB enthalten danach die falschen Daten.</p>
<p>Zusammen mit den [g:adressraum|virtuellen Adressen] entsteht eine doppelte Täuschung. Jedes Programm scheint einen eigenen Prozessor und einen eigenen Speicher zu besitzen. Den zweiten Teil davon erfand man Anfang der 1960er Jahre in Manchester für den Rechner Atlas.[q:kilburn1962] Peter Denning fasste das Prinzip 1970 in einem bis heute lesenswerten Überblick zusammen.[q:denning1970]</p>
<p>Fehlt eine Seite im Speicher, löst schon der Zugriff eine Unterbrechung aus. Das Betriebssystem holt die Seite von der SSD, trägt sie ein und lässt denselben Befehl noch einmal laufen. Auch hier merkt das Programm nichts.</p>

<h2>Daten hereinholen</h2>
<p>Eine Netzwerkkarte liefert heute Dutzende Gigabit je Sekunde. Würde der Prozessor jedes Byte selbst abholen, käme er zu nichts anderem.</p>
[lab:ea]
<p>Deshalb schreiben schnelle Geräte ihre Daten eigenständig in den Arbeitsspeicher. Das heißt Direct Memory Access, kurz DMA. Der Prozessor nennt nur Zieladresse und Länge und bekommt am Ende eine Meldung.</p>
<p>Jeffrey Mogul und K. K. Ramakrishnan beschrieben in den 1990er Jahren, was sonst droht: Unter hoher Last besteht ein Rechner nur noch aus Unterbrechungen und kommt nie dazu, die Pakete zu verarbeiten. Ihr Vorschlag, bei Andrang auf regelmäßiges Abfragen umzuschalten, steckt heute in gängigen Netzwerktreibern.[q:mogul1997]</p>
<tief titel="Was beim Einschalten passiert"><p>Nach dem Einschalten sind alle Caches leer und die Register undefiniert. Der Befehlszähler wird fest auf eine Adresse gesetzt, hinter der ein kleiner, unveränderlicher Speicher im Chip liegt. Das Programm darin richtet das Nötigste ein, prüft die Signatur der nächsten Stufe und startet sie. Diese stellt den Arbeitsspeicher ein, wobei die Laufzeiten der Leitungen tatsächlich ausgemessen werden. Erst dann lädt sie das Betriebssystem, das die Seitentabellen anlegt, die Uhr startet und zum ersten Mal in den Benutzermodus wechselt.</p></tief>`,
  merke: ['Die Hardware trennt Benutzer- und Systemmodus. Der Übergang führt immer an festgelegte Stellen.', 'Unterbrechungen lassen den Prozessor auf Ereignisse reagieren, ohne ständig nachzufragen.', 'Schnelle Geräte übertragen Daten per DMA selbst und melden sich erst am Ende.'],
  quiz: [
    { f: 'Warum darf ein Programm nicht selbst in den Systemmodus an eine beliebige Stelle springen?', a: ['Weil es dann langsamer würde', 'Weil es sonst jede Schutzmaßnahme umgehen könnte', 'Weil der Befehl zu lang wäre', 'Weil es keine Sprungbefehle gibt'], r: 1, e: 'Der Wechsel ist nur an Adressen erlaubt, die das Betriebssystem vorgibt. Dort wird jede Bitte geprüft.' },
    { f: 'Was macht DMA?', a: ['Es verschlüsselt den Speicher', 'Geräte übertragen Daten ohne Zutun des Prozessors in den Arbeitsspeicher', 'Es verdoppelt den Takt', 'Es ersetzt den Cache'], r: 1, e: 'Der Prozessor gibt nur Adresse und Länge vor und wird am Ende benachrichtigt.' },
    { f: 'Eine Karte empfängt 100.000 Pakete je Sekunde. Jede Unterbrechung kostet 4 µs. Wie viel Prozent eines Kerns gehen dafür verloren?', typ: 'zahl', r: 40, tol: .5, einheit: '%', e: '100.000 × 4 µs = 0,4 Sekunden je Sekunde, also 40 Prozent.' },
    { f: 'Was geschieht, wenn ein Programm auf eine Seite zugreift, die nicht im Speicher liegt?', a: ['Es stürzt immer ab', 'Der Prozessor unterbricht, das Betriebssystem lädt die Seite, der Befehl wird wiederholt', 'Es liest eine Null', 'Der Cache liefert den Wert'], r: 1, e: 'Das nennt man Seitenfehler. Nur wenn der Zugriff gar nicht erlaubt war, wird das Programm beendet.' }
  ]
});
