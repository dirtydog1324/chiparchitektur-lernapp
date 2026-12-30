kapitel({
  id: 'mehrkern', teil: 'system', titel: 'Mehrere Kerne, ein Speicher',
  frage: 'Warum machen acht Kerne ein Programm selten achtmal so schnell?',
  ziele: ['die Grenze der Parallelisierung mit Amdahl berechnen', 'begründen, warum große und kleine Kerne zusammenarbeiten', 'dem MESI-Protokoll Schritt für Schritt folgen', 'Kohärenz und Konsistenz unterscheiden'],
  html: String.raw`
<h2>Der Teil, der sich nicht teilen lässt</h2>
<p>Gene Amdahl verteidigte 1967 auf einer Tagung den Einzelprozessor. Sein Argument: In jedem Programm gibt es Abschnitte, die nacheinander ablaufen müssen. Selbst unendlich viele Prozessoren können nur den Rest beschleunigen.[q:amdahl1967]</p>
<F note="p ist der parallelisierbare Anteil, n die Zahl der Kerne. Für sehr große n nähert sich S dem Wert 1 ÷ (1 − p).">S(n) = \frac{1}{(1 - p) + \frac{p}{n}}</F>
[lab:amdahl]
<p>John Gustafson hielt 1988 dagegen: Wer größere Rechner bekommt, löst größere Aufgaben. Wettermodelle rechnen dann feiner, statt früher fertig zu sein. Wächst nur der parallele Teil mit, steigt der Gewinn nahezu linear.[q:gustafson1988] Beide haben recht, sie beantworten verschiedene Fragen.</p>

<h2>Große und kleine Kerne</h2>
<p>Nicht jede Aufgabe braucht das höchste Tempo. Eine Gruppe um Rakesh Kumar schlug 2003 vor, Kerne verschiedener Größe mit demselben Befehlssatz auf einem Chip zu mischen.[q:kumar2003] ARM brachte die Idee 2011 als big.LITTLE auf den Markt,[q:biglittle] heute steckt sie in fast jedem Smartphone und Notebook.</p>
[lab:dvfs]
<p>Dazu kommt das ständige Anpassen von Takt und Spannung, kurz [g:dvfs|DVFS]. Die Grundidee untersuchten Mark Weiser und Kollegen schon 1994: Es spart Energie, eine Aufgabe langsamer zu erledigen, statt schnell zu rechnen und dann zu warten.[q:weiser1994] Das gilt allerdings nur, solange der Rest des Geräts währenddessen wenig verbraucht. Hohe Leckströme und ein eingeschalteter Bildschirm sprechen für das Gegenteil: schnell fertig werden und alles schlafen legen.</p>

<h2>Zwei Kopien, eine Wahrheit</h2>
<p>Jeder Kern hat eigene Caches. Liest Kern 1 eine Variable und ändert Kern 2 sie danach, darf Kern 1 nicht mit dem alten Wert weiterrechnen. Diese Zusicherung heißt [g:kohaerenz|Cachekohärenz], und die Hardware erbringt sie, ohne dass Programme davon wissen.</p>
<p>Die Grundregel lautet: Viele dürfen lesen, aber nur einer darf schreiben, und dann hat niemand sonst eine Kopie. Das bekannteste Verfahren stammt von Mark Papamarcos und Janak Patel, 1984 an der University of Illinois entwickelt.[q:papamarcos1984] Nach den Anfangsbuchstaben seiner vier Zustände heißt es [g:mesi|MESI].</p>
[lab:mesi]
<p>Der Zustand „exklusiv“ ist der eigentliche Beitrag der Arbeit. Er merkt sich, dass niemand sonst die Zeile hat. Ein späteres Schreiben braucht dann keinerlei Busverkehr. Das spart viel, denn die meisten Daten gehören ohnehin nur einem Kern.</p>
<p>Bei Dutzenden Kernen kann nicht mehr jeder jedem zuhören. Dann führt ein Verzeichnis Buch, welcher Kern welche Zeile hält, und benachrichtigt nur die Betroffenen.</p>

<h2>Wer sieht was wann?</h2>
<p>Kohärenz regelt eine einzelne Speicherstelle. Schwieriger wird es bei zweien. Beide Variablen stehen anfangs auf 0:</p>
<pre><code>Kern 1            Kern 2
x = 1;            y = 1;
a = y;            b = x;</code></pre>
<p>Können a und b am Ende beide 0 sein? Nach gesundem Menschenverstand nicht: Einer der beiden muss zuerst geschrieben haben. Auf fast allen realen Prozessoren kommt es trotzdem vor. Schreibvorgänge landen nämlich zuerst in einem Puffer, während der folgende Ladebefehl schon vorauseilt.</p>
<p>Leslie Lamport definierte 1979, was man eigentlich erwartet: Das Ergebnis soll so aussehen, als wären alle Zugriffe in irgendeiner gemeinsamen Reihenfolge abgelaufen, in der jeder Kern seine eigene Programmreihenfolge einhält.[q:lamport1979] Kaum ein Prozessor garantiert das von sich aus, weil es Tempo kostet. Das [g:konsistenz|Konsistenzmodell] von x86 erlaubt genau die Umordnung aus dem Beispiel, ARM und RISC-V erlauben deutlich mehr. Wo es darauf ankommt, setzen Programmierer Sperren, atomare Befehle oder Speicherbarrieren.</p>
<tief titel="False Sharing vermeiden"><p>Zwei Threads zählen jeweils in einer eigenen Variablen. Liegen beide Variablen in derselben Cachezeile, reißen sich die Kerne diese Zeile gegenseitig aus der Hand. Das Programm wird durch den zweiten Thread womöglich langsamer statt schneller. Abhilfe schafft Abstand:</p><pre><code>struct { alignas(64) long zaehler; } pro_thread[8];  // C11/C++11</code></pre><p>Im MESI-Labor zeigt der Knopf „6-mal abwechselnd“ denselben Effekt.</p></tief>
<arbeit q="papamarcos1984" titel="Zwei Bits je Zeile genügen">Papamarcos und Patel kommen ohne zentrale Tabelle aus. Jeder Cache führt für jede Zeile nur zwei Zustandsbits und hört am gemeinsamen Bus mit. Ihr Ziel war, möglichst wenig Busverkehr zu erzeugen, denn der begrenzte die Zahl der Prozessoren. Aus ihren vier Zuständen „Excl-Mod, Excl-Unmod, Shared-Unmod, Invalid“ wurden die Buchstaben M, E, S und I.</arbeit>`,
  merke: ['Der serielle Anteil begrenzt die Beschleunigung: 5 Prozent davon deckeln sie bei 20.', 'Kohärenz: viele Leser oder genau ein Schreiber je Cachezeile.', 'Die Reihenfolge, in der andere Kerne Schreibvorgänge sehen, ist ohne besondere Befehle nicht garantiert.'],
  quiz: [
    { f: 'Ein Programm ist zu 90 % parallelisierbar. Welche Beschleunigung ist höchstens möglich?', typ: 'zahl', r: 10, tol: .01, einheit: '×', e: '1 ÷ (1 − 0,9) = 10, selbst mit unendlich vielen Kernen.' },
    { f: 'Kern 1 hält eine Zeile im Zustand „exklusiv“ und schreibt sie. Was passiert auf dem Bus?', a: ['Alle anderen Kerne werden benachrichtigt', 'Die Zeile wird in den Speicher geschrieben', 'Nichts', 'Die Zeile wird gelöscht'], r: 2, e: 'Niemand sonst hat eine Kopie. Der Zustand wechselt still auf „geändert“.' },
    { f: 'Was versteht man unter False Sharing?', a: ['Zwei Kerne lesen dieselbe Variable', 'Verschiedene Variablen liegen in derselben Cachezeile und werden von verschiedenen Kernen geschrieben', 'Ein Kern liest einen falschen Wert', 'Zwei Programme teilen sich eine Datei'], r: 1, e: 'Die Hardware verwaltet ganze Zeilen. Inhaltlich unabhängige Variablen werden so zum gemeinsamen Streitobjekt.' },
    { f: 'Worin unterscheiden sich Kohärenz und Konsistenz?', a: ['Es sind Synonyme', 'Kohärenz betrifft eine Speicherstelle, Konsistenz die Reihenfolge von Zugriffen auf verschiedene', 'Kohärenz gilt nur für Grafikprozessoren', 'Konsistenz betrifft nur die Festplatte'], r: 1, e: 'Kohärente Caches verhindern widersprüchliche Werte einer Variablen. Wann Schreibvorgänge auf mehrere Variablen sichtbar werden, regelt das Konsistenzmodell.' }
  ]
});

kapitel({
  id: 'gpu', teil: 'system', titel: 'Grafikprozessoren',
  frage: 'Warum rechnet ein Chip mit langsameren Kernen manche Aufgaben hundertmal schneller?',
  ziele: ['CPU und GPU nach ihrem Ziel unterscheiden', 'das SIMT-Modell erklären', 'erkennen, welche Aufgaben sich für eine GPU eignen'],
  html: String.raw`
<h2>Ein anderes Ziel</h2>
<p>Ein Bild in 4K hat gut acht Millionen Pixel. Für jeden laufen ähnliche Rechnungen ab, unabhängig voneinander, sechzigmal je Sekunde und öfter. Niemanden interessiert, wie lange ein einzelner Pixel braucht. Wichtig ist, dass alle rechtzeitig fertig sind.</p>
<p>Daraus folgt ein eigener Bauplan. Eine CPU ist darauf ausgelegt, einen Befehlsstrom möglichst schnell abzuarbeiten. Ein [g:gpu|Grafikprozessor] ist darauf ausgelegt, möglichst viele Befehlsströme gleichzeitig abzuarbeiten.</p>
[fig:cpugpu]
<p>Der wichtigste Unterschied zeigt sich beim Warten auf Speicher. Die CPU versteckt die Wartezeit mit großen Caches, Umsortieren und Spekulation. Die GPU wechselt einfach zu einem anderen Thread. Dafür hält sie Tausende davon bereit, jeder mit eigenen Registern.</p>

<h2>Ein Befehl, viele Threads</h2>
<p>Michael Flynn ordnete Rechner 1972 danach, wie viele Befehls- und Datenströme sie verarbeiten.[q:flynn1972] Führt ein Befehl dieselbe Operation auf vielen Daten aus, heißt das [g:simd|SIMD]. Auch CPUs besitzen solche Vektorbefehle, mit 4 bis 16 Werten auf einmal.</p>
<p>GPUs gehen einen Schritt weiter. Programmiert wird, als liefe jeder Thread für sich. Die Hardware fasst sie aber zu Gruppen zusammen, bei NVIDIA 32 Threads je [g:warp|Warp], die denselben Befehl im selben Takt ausführen. NVIDIA nennt das [g:simt|SIMT] und führte es 2006 mit der Tesla-Architektur ein.[q:lindholm2008]</p>
[lab:simt]
<p>Verzweigen sich die Threads einer Gruppe, laufen beide Wege nacheinander, und die jeweils Unbeteiligten pausieren. Forscher schlugen 2007 vor, Threads mit gleichem Weg dynamisch zu neuen Gruppen zu mischen, und berechneten dafür rund 20 Prozent Gewinn.[q:fung2007] In der Praxis gilt weiter: Wer für GPUs programmiert, vermeidet unregelmäßige Verzweigungen.</p>

<h2>Ein Blick in den H100</h2>
<p>NVIDIAs H100 von 2022 enthält 132 aktive Rechenblöcke mit je 128 Rechenwerken für 32-Bit-Gleitkommazahlen, zusammen 16.896.[q:hopper] Seine 80 Milliarden Transistoren verteilen sich auf 814 mm². Um so viele Rechenwerke zu füttern, sitzen Speicherstapel direkt neben dem Chip. Der Datenstrom beträgt rund drei Terabyte je Sekunde, dreißigmal so viel wie bei einem üblichen PC.</p>
<h2>Vom Bild zur Zahl</h2>
<p>Anfangs konnten Grafikchips nur Grafik. Findige Wissenschaftler tarnten ihre Gleichungen als Bilder, um die Rechenleistung zu nutzen. Mit CUDA öffnete NVIDIA 2007 die Hardware für allgemeine Programme in einer Erweiterung von C.[q:nickolls2008]</p>
<p>2012 trainierten Alex Krizhevsky, Ilya Sutskever und Geoffrey Hinton ein neuronales Netz auf zwei Spielegrafikkarten und gewannen damit den wichtigsten Wettbewerb der Bilderkennung mit großem Abstand.[q:alexnet2012] Seitdem bestimmt [k:ki|künstliche Intelligenz] die Entwicklung dieser Chips.</p>
<div class="tab scroll"><table class="stapel"><caption>Was passt wohin?</caption><thead><tr><th>Aufgabe</th><th>geeignet für</th><th>Grund</th></tr></thead><tbody><tr><td>Matrizen multiplizieren</td><td>GPU</td><td>Millionen gleiche, unabhängige Rechnungen</td></tr><tr><td>Bild filtern</td><td>GPU</td><td>jeder Pixel für sich</td></tr><tr><td>Quelltext übersetzen</td><td>CPU</td><td>viele Verzweigungen, lange Abhängigkeitsketten</td></tr><tr><td>Datenbankabfrage nach Schlüssel</td><td>CPU</td><td>wenige, unregelmäßige Zugriffe</td></tr></tbody></table></div>
<tief titel="Warum die Speicheranbindung so breit ist"><p>Führt ein Chip 16.896 Multiplikationen je Takt aus und braucht jede zwei neue 4-Byte-Zahlen, wären das bei 1,7 GHz rund 230 Terabyte je Sekunde. Kein Speicher liefert das. Drei Dinge machen die Rechnung erträglich: Register und Caches verwenden Daten mehrfach, benachbarte Threads lesen benachbarte Adressen und teilen sich Zugriffe, und HBM liefert immerhin einige Terabyte je Sekunde.</p><p>Programme, die je geladenem Byte nur wenig rechnen, erreichen trotzdem nie die Spitzenleistung. Bei ihnen bestimmt der Speicher das Tempo, nicht die Zahl der Rechenwerke.</p></tief>`,
  merke: ['CPUs verkürzen Wartezeit, GPUs füllen sie mit anderen Threads.', 'Eine Gruppe von 32 Threads teilt sich eine Befehlssteuerung. Verzweigen sie unterschiedlich, sinkt die Auslastung.', 'GPUs lohnen sich für viele gleichartige, unabhängige Rechnungen.'],
  quiz: [
    { f: 'Was tut eine GPU typischerweise, wenn ein Thread auf Speicher wartet?', a: ['Sie sagt den Wert voraus', 'Sie wechselt zu einem anderen Thread', 'Sie erhöht den Takt', 'Sie bricht den Thread ab'], r: 1, e: 'Tausende bereitstehende Threads machen die Wartezeit unsichtbar, solange genug Arbeit da ist.' },
    { f: 'In einem Warp mit 32 Threads nehmen 16 den einen und 16 den anderen Zweig, beide gleich lang. Wie hoch ist die Auslastung in diesem Abschnitt?', typ: 'zahl', r: 50, tol: .5, einheit: '%', e: 'Beide Zweige laufen nacheinander, jeweils mit der Hälfte der Rechenwerke.' },
    { f: 'Welche Aufgabe ist für eine GPU schlecht geeignet?', a: ['Helligkeit aller Pixel anpassen', 'Zwei große Matrizen multiplizieren', 'Einer verketteten Liste Element für Element folgen', 'Millionen Partikel simulieren'], r: 2, e: 'Jeder Schritt hängt vom vorigen ab. Es gibt nichts, was parallel laufen könnte.' },
    { f: 'Was leistete CUDA?', a: ['Es machte GPUs billiger', 'Es erlaubte, GPUs mit einer C-ähnlichen Sprache allgemein zu programmieren', 'Es ersetzte die CPU', 'Es erfand das neuronale Netz'], r: 1, e: 'Vorher mussten Berechnungen als Grafikoperationen formuliert werden.' }
  ]
});

kapitel({
  id: 'ki', teil: 'system', titel: 'Beschleuniger für künstliche Intelligenz',
  frage: 'Was macht einen KI-Chip anders als einen Grafikprozessor?',
  ziele: ['begründen, warum Datentransport mehr kostet als Rechnen', 'die Arbeitsweise eines systolischen Feldes beschreiben', 'die Wahl kleiner Zahlenformate erklären'],
  html: String.raw`
<h2>Fast alles ist Malnehmen und Addieren</h2>
<p>Ein neuronales Netz besteht im Kern aus Matrixmultiplikationen. Jeder Ausgabewert ist eine Summe vieler Produkte aus Eingabe und Gewicht. Die Grundoperation heißt Multiplizieren und Akkumulieren, kurz MAC. Große Sprachmodelle brauchen für ein einziges Wort Milliarden davon.</p>
<p>Diese Rechnung ist vollkommen regelmäßig. Es gibt keine Verzweigungen, keine Überraschungen. Sprungvorhersage, Umsortieren und Cacheverwaltung, also fast alles, womit sich der vorige Teil beschäftigt hat, sind überflüssig. Man kann die Fläche für Rechenwerke nutzen.</p>

<h2>Der wahre Preis einer Rechnung</h2>
[lab:energie]
<p>Mark Horowitz stellte diese Zahlen 2014 zusammen, und sie prägen den Chipentwurf seither.[q:horowitz2014] Einen Wert aus dem Arbeitsspeicher zu holen, kostet mehrere Hundert Mal so viel Energie, wie ihn zu multiplizieren. Wer Energie sparen will, muss jeden geholten Wert möglichst oft wiederverwenden. Und er sollte mit kleineren Zahlen rechnen, denn der Aufwand für eine Multiplikation wächst ungefähr quadratisch mit der Länge der Mantisse.</p>

<h2>Ein Herzschlag für Daten</h2>
<p>H. T. Kung beschrieb 1982 einen Aufbau, der genau das leistet: ein Gitter einfacher Zellen, durch das Daten im Takt wandern. Jeder Wert wird einmal geladen und in vielen Zellen benutzt. Kung verglich das mit dem Blut, das vom Herzen durch den Körper gepumpt wird, daher der Name [g:systolisch|systolisches Feld].[q:kung1982]</p>
[lab:systolisch]
<p>Google griff die Idee für seine [g:tpu|Tensor Processing Unit] auf. Die erste Fassung besitzt ein Feld aus 256 mal 256 Zellen, die mit 8-Bit-Zahlen rechnen, und erreicht bis zu 92 Billionen Operationen je Sekunde. Bei den Netzen in Googles Rechenzentren war sie 15- bis 30-mal schneller als damalige CPUs und GPUs, bezogen auf die Leistungsaufnahme lag der Vorsprung bei Faktor 30 bis 80.[q:jouppi2017]</p>
<arbeit q="jouppi2017" titel="Ein Beschleuniger aus Sorge um Strom und Platz">Die Arbeit berichtet offen über Entwurfsentscheidungen im laufenden Betrieb. Bemerkenswert ist die Begründung für einfache, vorhersehbare Hardware: Nutzer warten auf Antworten, deshalb zählt die Zeit im ungünstigen Fall mehr als der Durchschnitt. Funktionen wie Caches und spekulative Ausführung verbessern nur den Durchschnitt.</arbeit>

<h2>Warum Sprachmodelle am Speicher hängen</h2>
<p>Ein Sprachmodell erzeugt Text Stück für Stück. Für jedes Stück müssen im einfachsten Fall sämtliche Gewichte einmal gelesen werden. Ein Modell mit 70 Milliarden Gewichten zu je einem Byte bedeutet 70 Gigabyte Datenverkehr je Textbaustein:</p>
<F note="Die Zahl der Rechenwerke spielt dabei gar keine Rolle. Betreiber bündeln deshalb viele Anfragen, damit sich jeder Lesevorgang mehrfach lohnt.">\frac{3000 \text{~GB/s}}{70 \text{~GB}} \approx 43 \text{~Textbausteine~je~Sekunde}</F>
<p>Die Schere geht weiter auf. Nach einer Auswertung von Amir Gholami und Kollegen stieg die Spitzenrechenleistung von Servern in 20 Jahren um das 60.000-Fache, die Bandbreite des DRAM nur um das 100-Fache.[q:gholami2024] Die [g:memorywall|Memory Wall] ist damit zurück, und sie erklärt den Aufwand für [k:chiplets|gestapelten Speicher].</p>

<h2>Weniger Bits, mehr Tempo</h2>
<p>Neuronale Netze sind erstaunlich tolerant gegenüber Rundungsfehlern. 2017 zeigte ein Team von Baidu und NVIDIA, dass sich Netze mit 16-Bit-Zahlen trainieren lassen, wenn man einige Größen weiterhin genauer mitführt.[q:narang2017] Das Format [g:bf16|BF16] behält den Zahlenbereich von 32 Bit und verzichtet auf Genauigkeit.[q:kalamkar2019] 2022 einigten sich NVIDIA, Arm und Intel auf zwei 8-Bit-Formate.[q:micikevicius2022] Inzwischen sind sogar 4-Bit-Formate im Einsatz.</p>
<p>Wie die Formate aufgebaut sind, kannst du im Kapitel [k:rechnen|Rechnen mit Gattern] mit dem Zahlenlabor nachvollziehen.</p>
<tief titel="Warum halbe Breite mehr als doppelt so viel bringt"><p>Halbiert man die Zahl der Bits, passen doppelt so viele Werte in denselben Speicher und durch dieselbe Leitung. Die Multiplizierer schrumpfen aber stärker:</p><F note="Mitgezählt ist die gedachte führende Eins der Mantisse.">Aufwand \propto (m + 1)^2</F><p>FP32 hat 24 Mantissenstellen, FP16 hat 11, BF16 nur 8. Ein Multiplizierer für BF16 ist also grob neunmal kleiner als einer für FP32, 64 gegenüber 576 Einheiten.</p></tief>
<p>Heutige KI-Chips sind keine reinen Exoten mehr. GPUs enthalten eigene Matrixeinheiten, Smartphone-Prozessoren eine NPU. Umgekehrt haben die Beschleuniger programmierbare Vektoreinheiten bekommen, weil sich die Netze schneller ändern als die Chips.</p>`,
  merke: ['Datentransport kostet weit mehr Energie als Rechnen.', 'Ein systolisches Feld verwendet jeden geladenen Wert viele Male.', 'Kleinere Zahlenformate sparen Speicher, Übertragung und überproportional viel Rechenfläche.'],
  quiz: [
    { f: 'Wie viele Multiplizierer enthält das Feld der ersten TPU mit 256 × 256 Zellen?', typ: 'zahl', r: 65536, tol: 1, einheit: '', e: '256 × 256 = 65.536. Bei 700 MHz und zwei Operationen je Zelle sind das rund 92 Billionen Operationen je Sekunde.' },
    { f: 'Welcher Vorgang braucht am meisten Energie?', a: ['32-Bit-Addition', '32-Bit-Gleitkomma-Multiplikation', 'Lesen aus dem Cache', 'Lesen aus dem Arbeitsspeicher'], r: 3, e: 'Der Zugriff außerhalb des Chips liegt um zwei bis drei Größenordnungen über einer Multiplikation.' },
    { f: 'Warum kommen KI-Beschleuniger ohne Sprungvorhersage aus?', a: ['Sie sind zu klein dafür', 'Matrixmultiplikationen enthalten keine datenabhängigen Verzweigungen', 'Sie rechnen langsamer', 'Sprungvorhersage ist patentiert'], r: 1, e: 'Der Ablauf steht vollständig vorher fest. Der Compiler kann ihn taktgenau planen.' },
    { f: 'Was gibt BF16 gegenüber FP32 auf?', a: ['Den Zahlenbereich', 'Das Vorzeichen', 'Genauigkeit in der Mantisse', 'Die Null'], r: 2, e: 'Der Exponent bleibt bei 8 Bit, die Mantisse schrumpft von 23 auf 7 Bit.' }
  ]
});

kapitel({
  id: 'chiplets', teil: 'system', titel: 'SoC, Chiplets und Gehäuse',
  frage: 'Warum bestehen die größten Prozessoren aus vielen kleinen Chips?',
  ziele: ['die Blöcke eines SoC benennen', 'abwägen, wann sich Chiplets lohnen', '2D-, 2,5D- und 3D-Aufbau unterscheiden'],
  html: String.raw`
<h2>Ein ganzes System auf einem Chip</h2>
<p>In einem Smartphone gibt es keinen einzelnen „Prozessor“ mehr. Auf einem Chip sitzen CPU-Kerne verschiedener Größe, Grafik, KI-Beschleuniger, Kameraverarbeitung, Funk und Speichersteuerung. Man spricht vom [g:soc|System-on-Chip].</p>
[fig:soc]
<p>Früher verband ein gemeinsamer Bus alle Blöcke. Bei vielen Teilnehmern wird er zum Nadelöhr. William Dally und Brian Towles schlugen 2001 vor, stattdessen Pakete durch ein kleines Netzwerk zu schicken: „Route packets, not wires“. Sie schätzten den Flächenaufwand auf nur 6,6 Prozent.[q:dally2001] Heute ist ein solches [g:noc|Network-on-Chip] der Normalfall.</p>

<h2>Teilen und zusammensetzen</h2>
<p>Große Chips haben zwei Feinde: das Belichtungsfeld von 26 mal 33 mm und die [k:ausbeute|Ausbeute]. Chiplets umgehen beide.</p>
[lab:teilen]
<p>AMD wählte diesen Weg 2017 für seine Serverprozessoren.[q:amdmcm] Neben der Ausbeute nennt der Hersteller weitere Gründe:[q:naffziger2021]</p>
<ul><li><b>Mischen:</b> Rechenkerne profitieren vom neuesten Prozess, analoge Anschlüsse kaum. Sie können aus einer älteren, billigeren Fabrik kommen.</li><li><b>Baukasten:</b> Dieselben Chiplets ergeben Desktop- und Serverprozessoren, je nach Anzahl.</li></ul>
<p>Der Nachteil liegt in der Verbindung. Ein Signal, das den Chip verlässt, kostet mehr Zeit und Energie als eines, das darauf bleibt. Deshalb ist die Gehäusetechnik von einer Nebensache zur Schlüsseltechnik geworden.</p>

<h2>Vier Arten, Chips zu verbinden</h2>
[lab:gehaeuse]
<p>Ein gutes Beispiel ist Speicher für Grafikprozessoren. [g:hbm|HBM] stapelt DRAM-Chips, verbindet sie senkrecht durch [g:tsv|Durchkontaktierungen] im Silizium und führt sie über Tausende feiner Leitungen zum Rechenchip. Der 2025 verabschiedete Standard HBM4 sieht 2.048 Datenleitungen mit je 8 Gigabit je Sekunde vor.[q:hbm4]</p>
<F note="Zum Vergleich: Zwei Kanäle DDR5-6400 in einem PC liefern rund 0,1 TB/s.">2048 \cdot 8 \text{~Gbit/s} = 16384 \text{~Gbit/s} \approx 2 \text{~TB/s~je~Stapel}</F>
<p>Damit Chiplets verschiedener Hersteller zusammenpassen, gibt es seit 2022 den offenen Standard UCIe. Seine Verfasser haben untersucht, wie sich die Energie je Bit senken lässt, wenn die Kontakte beim 3D-Stapeln immer enger rücken: Dann dürfen die Schaltungen dahinter einfacher und langsamer werden, weil es einfach mehr Leitungen gibt.[q:sharma2024]</p>
<tief titel="Warum viele langsame Leitungen besser sind als wenige schnelle"><p>Eine lange, schnelle Leitung braucht Entzerrer, Takterzeugung und Fehlerkorrektur. Das kostet einige Pikojoule je Bit. Eine kurze, langsame Leitung kommt fast mit einem gewöhnlichen Inverter aus und liegt weit darunter. Enge Kontakte erlauben, auf Tempo je Leitung zu verzichten und trotzdem mehr Daten zu übertragen.</p><p>Die Grenze setzt die Fertigung: Lotkugeln lassen sich nicht beliebig verkleinern. Beim [g:bonding|Hybrid-Bonding] entfallen sie ganz.</p></tief>
<arbeit q="naffziger2021" titel="Vier mal 213 ist billiger als einmal 777">AMDs Entwickler legen offen, wie sie rechneten. Ein gedachter Einzelchip mit 32 Kernen wäre 777 mm² groß geworden. Vier Chips zu je 213 mm² brauchen zusammen 852 mm², also zehn Prozent mehr Silizium. Nach den internen Ausbeutemodellen kostet die Lösung trotzdem nur etwa 59 Prozent. Die Angabe stammt vom Hersteller selbst.</arbeit>`,
  merke: ['Ein SoC vereint spezialisierte Blöcke, verbunden durch ein Netzwerk auf dem Chip.', 'Chiplets verbessern die Ausbeute und erlauben, Fertigungsprozesse zu mischen.', 'Je dichter die Verbindungen zwischen Chips, desto weniger Energie kostet jedes Bit.'],
  quiz: [
    { f: 'Welche Bandbreite liefert ein HBM4-Stapel mit 2.048 Leitungen zu je 8 Gbit/s ungefähr?', typ: 'zahl', r: 2, tol: .1, einheit: 'TB/s', e: '2.048 × 8 = 16.384 Gbit/s. Geteilt durch 8 Bit je Byte sind das 2.048 GB/s, also rund 2 TB/s.' },
    { f: 'Warum kann ein Entwurf aus vier Chiplets billiger sein, obwohl er insgesamt mehr Silizium braucht?', a: ['Weil Chiplets keine Transistoren haben', 'Weil ein Defekt nur einen kleinen Chip unbrauchbar macht', 'Weil kein Gehäuse nötig ist', 'Weil sie langsamer takten'], r: 1, e: 'Beim großen Chip ist mit jedem Defekt die gesamte Fläche verloren.' },
    { f: 'Was ist ein Interposer?', a: ['Ein Programm zum Übersetzen', 'Ein Zwischenträger mit feinen Leitungen zwischen Chips im selben Gehäuse', 'Ein Kühlkörper', 'Eine Speicherart'], r: 1, e: 'Er ermöglicht Tausende Verbindungen, die auf einer normalen Trägerplatte keinen Platz hätten.' },
    { f: 'Was schlugen Dally und Towles 2001 vor?', a: ['Mehr Metallebenen', 'Optische Leitungen', 'Datenpakete in einem Netzwerk statt eigener Leitungen zwischen allen Blöcken', 'Den Verzicht auf Caches'], r: 2, e: 'Regelmäßige, gemeinsam genutzte Leitungen lassen sich besser planen und auslasten.' }
  ]
});

kapitel({
  id: 'zukunft', teil: 'system', titel: 'Grenzen und Auswege',
  frage: 'Was kommt, wenn Transistoren nicht mehr kleiner werden?',
  ziele: ['physikalische und wirtschaftliche Grenzen unterscheiden', 'neue Ansätze nach ihrer Reife einordnen', 'begründen, warum Software wieder wichtiger wird'],
  html: String.raw`
<h2>Welche Grenze eigentlich?</h2>
<p>„Das Ende von Moores Gesetz“ wird seit Jahrzehnten angekündigt. Es hilft, drei Grenzen zu trennen:</p>
<ul><li><b>Physik:</b> Ein Siliziumatom misst rund 0,2 Nanometer, eine Nanosheet-Lage ist nur noch etwa fünf Nanometer dick. Viel dünner geht es mit Silizium nicht, weil Oberflächenrauheit die Elektronen dann stark bremst.</li><li><b>Energie:</b> Die 60 Millivolt je Dekade aus dem Kapitel über den [k:mosfet|MOSFET] halten die Spannung fest. Damit ist jede weitere Verdichtung zuerst ein Wärmeproblem.</li><li><b>Geld:</b> Eine moderne Fabrik kostet zweistellige Milliardenbeträge. Der Preis je Transistor sinkt kaum noch. Damit wackelt der ursprüngliche, wirtschaftliche Kern von Moores Beobachtung.</li></ul>
<p>Thomas Theis und Philip Wong deuten das nicht als Ende, sondern als Anfang: Wenn Schrumpfen nicht mehr alles überstrahlt, bekommen andere Ideen eine Chance.[q:theis2017]</p>

<h2>Wo neue Leistung herkommt</h2>
<div class="tab scroll" style="--min:680px"><table><caption>Ansätze, geordnet nach ihrer Nähe zur Serie (Stand Ende 2026)</caption><thead><tr><th>Ansatz</th><th>Idee</th><th>Stand</th></tr></thead><tbody>
<tr><td><b>Strom von der Rückseite</b></td><td>Versorgung und Signale trennen</td><td>bei Intel in Serie,[q:intel18a] bei TSMC mit A16 für 2027 erwartet[q:tsmc2026]</td></tr>
<tr><td><b>3D-Stapel</b></td><td>Cache und Logik übereinander</td><td>in Serie, begrenzt durch Wärme</td></tr>
<tr><td><b>A14-Generation</b></td><td>weitere Verdichtung mit Nanosheets</td><td>bei TSMC für 2028 geplant[q:tsmca14]</td></tr>
<tr><td><b>Optische Verbindungen</b></td><td>Licht statt Strom für lange Wege</td><td>zwischen Geräten üblich, rückt an den Chip heran</td></tr>
<tr><td><b>[g:cfet|CFET]</b></td><td>n- und p‑Transistor übereinander</td><td>Labormuster bei Intel, Samsung und TSMC[q:spectrumcfet]</td></tr>
<tr><td><b>Rechnen im Speicher</b></td><td>Matrixmultiplikation direkt in der Speicherzelle</td><td>Prototypen und erste Nischenprodukte[q:sebastian2020]</td></tr>
<tr><td><b>[g:neuromorph|Neuromorphe Chips]</b></td><td>Impulse statt Takt, Rechnen nur bei Bedarf</td><td>Forschungschips wie TrueNorth und Loihi[q:merolla2014,davies2018]</td></tr>
<tr><td><b>Zweidimensionale Materialien</b></td><td>Kanal aus einer einzigen Moleküllage</td><td>Grundlagenforschung[q:desai2016]</td></tr></tbody></table></div>

<h2>Drei Ideen genauer betrachtet</h2>
<h3>Rechnen, wo die Daten sind</h3>
<p>Wenn der Transport das Teure ist, liegt es nahe, ihn zu vermeiden. In einem Gitter aus Widerständen lässt sich eine Matrixmultiplikation in einem Schritt erledigen: Die Gewichte stecken in den Leitwerten, die Eingaben sind Spannungen, und die Ströme addieren sich auf der gemeinsamen Leitung von selbst.</p>
<F note="Ohmsches Gesetz für jedes Produkt, Kirchhoffs Knotenregel für die Summe.">I_j = \sum_i G_{ij} \cdot V_i</F>
<p>Als Bauelement kommt unter anderem der [g:memristor|Memristor] infrage, den ein Team bei Hewlett-Packard 2008 mit einem realen Bauteil verband.[q:strukov2008] Die Schwierigkeit liegt in der Genauigkeit. Analoge Werte rauschen und driften, und jede Umwandlung zurück in digitale Zahlen kostet Energie.</p>
<h3>Ein Kanal aus drei Atomlagen</h3>
<p>Molybdändisulfid bildet von Natur aus Schichten, die nur eine Moleküllage dick sind. 2016 baute eine Gruppe in Berkeley daraus einen Transistor, dessen Gate ein Kohlenstoffnanoröhrchen von einem Nanometer Durchmesser ist.[q:desai2016] Er schaltet. Von da bis zu Milliarden gleichmäßiger Exemplare auf einem Wafer ist es ein weiter Weg.</p>
<h3>Licht statt Elektronen</h3>
<p>Elektrische Leitungen verbrauchen umso mehr Energie, je länger und schneller sie sind. Licht im Wellenleiter kennt dieses Problem kaum. David Miller rechnete 2009 vor, dass ein optischer Sender für Verbindungen auf dem Chip mit rund 10 Femtojoule je Bit auskommen müsste, um sich zu lohnen.[q:miller2009] In Rechenzentren rücken optische Anschlüsse derzeit bis in das Prozessorgehäuse vor.</p>

<h3>Und Quantencomputer?</h3>
<p>Sie sind kein schnellerer Ersatz für heutige Prozessoren. Für bestimmte Probleme, etwa das Verhalten von Molekülen, versprechen sie große Vorteile, für Textverarbeitung oder Videos keinen. John Preskill prägte 2018 den Begriff der verrauschten Zwischenzeit: Geräte mit einigen Dutzend bis Hundert Qubits, deren Fehlerraten lange Rechnungen noch nicht zulassen.[q:preskill2018] Gesteuert werden sie ohnehin von gewöhnlichen Chips.</p>

<h2>Viel Platz nach oben</h2>
<p>Richard Feynman sagte 1959, am unteren Ende sei noch viel Platz. Eine Gruppe um Charles Leiserson am MIT dreht den Satz 2020 um: Nun sei viel Platz am oberen Ende, bei Software, Algorithmen und spezialisierter Hardware.[q:leiserson2020] Jahrzehntelang durfte Software verschwenderisch sein, der nächste Prozessor glich es aus. Diese Zeit ist vorbei.</p>
<p>Hennessy und Patterson ziehen daraus denselben Schluss: Fortschritt kommt künftig von Menschen, die Anwendung, Sprache, Architektur und Schaltung gemeinsam denken.[q:hennessy2019] Wenn du bis hierher gelesen hast, kennst du alle vier Ebenen. Als Nächstes lohnt ein Blick in die Lehrbücher von Harris und Harris[q:harris2021] sowie Hennessy und Patterson[q:hp2017], beide sind im Quellenverzeichnis verlinkt.</p>
<arbeit q="merolla2014" titel="Eine Million Nervenzellen mit 63 Milliwatt">IBMs Chip TrueNorth bildet mit 5,4 Milliarden Transistoren 4.096 kleine Kerne mit zusammen einer Million Neuronen und 256 Millionen Verbindungen nach. In einer Vorführung erkannte er Objekte in einem Videobild und nahm dabei nur 63 Milliwatt auf. Durchgesetzt hat sich der Ansatz bisher nicht: Die Netze, die sich am besten trainieren lassen, passen schlecht zu dieser Hardware.</arbeit>`,
  merke: ['Begrenzt wird der Fortschritt durch Physik, Energie und Kosten, und die Kosten melden sich zuerst.', 'Rückseitenversorgung und 3D-Stapel sind da, CFET folgt vermutlich, Neuartiges bleibt vorerst Forschung.', 'Bessere Software und passende Hardware bringen künftig mehr als kleinere Transistoren.'],
  quiz: [
    { f: 'Wie erledigt ein Widerstandsgitter eine Addition?', a: ['Mit Volladdierern am Rand', 'Die Ströme aller Zellen einer Spalte addieren sich auf der gemeinsamen Leitung', 'Gar nicht, es multipliziert nur', 'Durch mehrfaches Auslesen'], r: 1, e: 'Nach Kirchhoffs Knotenregel ist der Gesamtstrom die Summe der Einzelströme.' },
    { f: 'Welcher Ansatz ist Ende 2026 bereits in Serienprodukten zu finden?', a: ['CFET', 'Transistoren aus Molybdändisulfid', 'Stromversorgung von der Rückseite', 'Memristor als Arbeitsspeicher im PC'], r: 2, e: 'Intel setzt sie in der Generation 18A ein.' },
    { f: 'Was meint „Viel Platz am oberen Ende“?', a: ['Chips sollen größer werden', 'Verbesserungen bei Software, Algorithmen und Architektur', 'Mehr Metallebenen', 'Rechner auf Dächern'], r: 1, e: 'Leiserson und Kollegen spielen auf Feynmans Satz über den Platz am unteren Ende an, also bei der Verkleinerung.' },
    { f: 'Welche Grenze betrifft Moores ursprüngliche Beobachtung am direktesten?', a: ['Die Lichtgeschwindigkeit', 'Die Kosten je Transistor', 'Die Zahl der Programmierer', 'Der Schmelzpunkt von Silizium'], r: 1, e: 'Moore beschrieb die Zahl der Bauelemente bei minimalen Kosten je Bauelement.' }
  ]
});
