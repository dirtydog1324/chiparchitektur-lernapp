kapitel({
  id: 'ursprung', teil: 'geschichte', titel: 'Vom Relais zum integrierten Schaltkreis',
  frage: 'Wie wurde aus einer mathematischen Idee ein Stück Silizium, das rechnen kann?',
  ziele: ['erklären, warum Schalter genügen, um zu rechnen', 'Relais, Röhre und Transistor vergleichen', 'den Beitrag von Kilby, Hoerni und Noyce unterscheiden'],
  html: String.raw`
<h2>Rechnen heißt schalten</h2>
<p>Am Anfang steht keine Maschine, sondern ein Gedanke. 1936 beschreibt Alan Turing eine gedachte Maschine, die jede andere nachahmen kann, wenn man ihr deren Bauplan als Eingabe gibt.[q:turing1936] Ein einziges Gerät reicht also für alle berechenbaren Aufgaben. Was sich ändert, ist nur das Programm.</p>
<p>Zwei Jahre später zeigt Claude Shannon, wie man so etwas baut. Er erkennt, dass Schaltungen aus Relais denselben Regeln folgen wie die Logik von George Boole: Zwei Schalter hintereinander verhalten sich wie ein UND, zwei nebeneinander wie ein ODER.[q:shannon1938] Damit lassen sich Schaltungen ausrechnen, statt sie auszuprobieren.</p>
<p>Alles, was du in dieser App lernst, ruht auf diesen beiden Ideen. Ein moderner Prozessor ist eine sehr große Zahl sehr kleiner Schalter, die nach Shannons Regeln verbunden sind und ein Programm nach Turings Vorbild ausführen.</p>

<h2>Drei Schalter im Vergleich</h2>
<p>Konrad Zuse baut 1941 in Berlin mit der Z3 den ersten voll funktionsfähigen programmgesteuerten Rechner. Er nutzt rund 2.000 Relais und rechnet bereits binär und mit [g:gleitkomma|Gleitkommazahlen].[q:zuse] Mechanische Kontakte sind aber träge, die Maschine kommt auf etwa fünf Takte je Sekunde.[q:zuseflyer]</p>
<p>Elektronenröhren haben keine bewegten Teile. ENIAC, 1946 vorgestellt, rechnet mit rund 18.000 Stück und ist um Größenordnungen schneller. Der Preis dafür sind Hitze, Platzbedarf und ständige Ausfälle: Alle ein bis zwei Tage brennt eine Röhre durch.[q:chmeniac]</p>
<p>Im Dezember 1947 drücken John Bardeen und Walter Brattain bei den Bell Labs zwei Goldkontakte auf ein Stück Germanium und beobachten eine Verstärkung.[q:chm1947,bardeen1948] Der [g:transistor|Transistor] braucht keine Heizung, keinen Glaskolben und kein Vakuum. Gemeinsam mit William Shockley, der die Theorie des flächigen Transistors ausarbeitet, erhalten sie 1956 den Nobelpreis.[q:nobel1956]</p>
<div class="tab scroll"><table class="stapel"><caption>Derselbe Zweck, drei Techniken</caption><thead><tr><th>Schalter</th><th>Prinzip</th><th>typische Schaltzeit</th><th>Schwachpunkt</th></tr></thead><tbody>
<tr><td>Relais</td><td>Magnet bewegt Kontakt</td><td>einige Millisekunden</td><td>Mechanik, Verschleiß</td></tr>
<tr><td>Röhre</td><td>Gitter steuert Elektronen im Vakuum</td><td>unter einer Mikrosekunde</td><td>Heizung, Ausfälle</td></tr>
<tr><td>Transistor heute</td><td>Feld steuert Elektronen im Kristall</td><td>wenige Pikosekunden</td><td>Leckstrom, Wärme</td></tr></tbody></table></div>

<h2>Das Problem der vielen Drähte</h2>
<p>Ende der 1950er Jahre sind Transistoren zuverlässig genug für große Rechner. Nun wird die Verdrahtung zum Hindernis: Zehntausende Bauteile müssen von Hand verlötet werden, und jede Lötstelle kann versagen.</p>
<p>Jack Kilby findet 1958 bei Texas Instruments den ersten Ausweg. Wenn Transistoren, Widerstände und Kondensatoren alle aus Halbleitermaterial bestehen können, warum dann nicht aus einem einzigen Stück?[q:kilby1976] Sein Muster funktioniert, doch die Teile sind noch mit feinen Golddrähten verbunden. Dafür erhält er im Jahr 2000 den Nobelpreis.[q:nobel2000]</p>
<p>Den Weg zur Massenfertigung öffnet ein anderes Team. Jean Hoerni bei Fairchild lässt die schützende Oxidschicht einfach auf dem Silizium liegen und öffnet nur dort Fenster, wo er Kontakte braucht. Robert Noyce erkennt, dass man auf diese ebene Isolierschicht die Leitungen als dünnen Metallfilm aufbringen kann. Sein Patentantrag folgt im Juli 1959, die ersten funktionierenden Muster entstehen 1960.[q:chm1959] Jetzt lässt sich eine ganze Schaltung in einem Arbeitsgang drucken, wie eine Seite Text.</p>
<arbeit q="kilby1976" titel="Kilby über seine eigene Erfindung">Kilby beschreibt rückblickend, wie viele Gruppen gleichzeitig an der Miniaturisierung arbeiteten. Der entscheidende Gedanke war wirtschaftlich: Ein Hersteller von Halbleitern kann nur Halbleiter billig fertigen, also sollte alles daraus bestehen.</arbeit>

<h2>Der Schalter, der sich durchsetzte</h2>
<p>Die ersten Chips nutzen Bipolartransistoren. 1960 zeigen Mohamed Atalla und Dawon Kahng einen anderen Typ, bei dem eine Spannung durch eine Isolierschicht hindurch wirkt: den [g:mosfet|MOSFET].[q:chmtl] Er ist zunächst langsamer und störanfällig, aber er ist einfacher aufgebaut und lässt sich fast beliebig verkleinern.</p>
<p>1963 kombinieren Frank Wanlass und Chih-Tang Sah zwei Sorten davon, eine leitet bei hoher und eine bei niedriger Spannung. In ihrer Schaltung ist immer eine der beiden gesperrt. Im Ruhezustand fließt deshalb fast kein Strom, nur einige Nanowatt werden verbraucht.[q:wanlass1963] Diese Technik heißt [g:cmos|CMOS] und steckt heute in praktisch jedem digitalen Chip.</p>
<tief titel="Warum Germanium verschwand"><p>Germanium war das Material der ersten Jahre, weil es sich leichter reinigen ließ. Silizium gewann aus zwei Gründen: Seine größere Bandlücke lässt höhere Betriebstemperaturen zu, und es bildet an der Luft ein stabiles, dichtes und hervorragend isolierendes Oxid. Germaniumoxid dagegen löst sich in Wasser. Ohne das Siliziumdioxid gäbe es weder den Planarprozess noch den MOSFET in seiner klassischen Form.</p></tief>`,
  merke: ['Reihenschaltung entspricht UND, Parallelschaltung ODER. Mehr braucht digitale Logik im Kern nicht.', 'Kilby vereinte die Bauelemente, Hoerni und Noyce machten daraus ein druckbares Verfahren.', 'CMOS verbraucht im Ruhezustand fast nichts, weil in jedem Zweig ein Transistor sperrt.'],
  quiz: [
    { f: 'Welche Einsicht verdanken wir Shannons Arbeit von 1938?', a: ['Schaltungen lassen sich mit boolescher Algebra berechnen', 'Transistoren kann man verkleinern', 'Programme gehören in den Speicher', 'Silizium ist besser als Germanium'], r: 0, e: 'Shannon übertrug die boolesche Algebra auf Relaisschaltungen. Reihen- und Parallelschaltung entsprechen UND und ODER.' },
    { f: 'Was unterschied den Ansatz von Hoerni und Noyce von Kilbys erstem Muster?', a: ['Sie verwendeten Röhren statt Transistoren', 'Die Verbindungen wurden als Metallschicht auf einer Oxidschicht aufgebracht', 'Ihr Chip hatte mehr Transistoren', 'Sie nutzten Germanium'], r: 1, e: 'Kilbys Muster war noch mit Drähten verbunden. Auf der ebenen, isolierten Oberfläche des Planarprozesses lassen sich Leitungen drucken.' },
    { f: 'Warum verbraucht eine ruhende CMOS-Schaltung so wenig Strom?', a: ['Sie arbeitet mit sehr niedriger Spannung', 'Der Takt wird abgeschaltet', 'Zwischen Versorgung und Masse ist immer mindestens ein Transistor gesperrt', 'Sie besteht nur aus p‑Kanal-Transistoren'], r: 2, e: 'n- und p‑Kanal-Transistor reagieren gegensätzlich auf dieselbe Eingangsspannung. Einer von beiden unterbricht den Weg.' },
    { f: 'Welcher Vorteil machte Silizium zum Standardmaterial?', a: ['Es leitet besser als Kupfer', 'Es bildet ein stabiles, gut isolierendes Oxid', 'Es ist magnetisch', 'Es muss nicht gereinigt werden'], r: 1, e: 'Siliziumdioxid schützt, isoliert und dient als Maske. Es ist die Grundlage für Planarprozess und MOSFET.' }
  ]
});

kapitel({
  id: 'mikroprozessor', teil: 'geschichte', titel: 'Vom 4004 zum Chiplet',
  frage: 'Warum wurden Prozessoren 30 Jahre lang von allein schneller, und warum hörte das auf?',
  ziele: ['Moores Beobachtung richtig wiedergeben', 'in Messdaten den Bruch um 2005 erkennen', 'erklären, was „5 nm“ heute bedeutet'],
  html: String.raw`
<h2>Ein Rechner auf zwölf Quadratmillimetern</h2>
<p>1969 bestellt der japanische Hersteller Busicom bei Intel einen Satz von Spezialchips für Tischrechner. Ted Hoff und Stanley Mazor schlagen stattdessen einen kleinen, programmierbaren Prozessor vor. Federico Faggin entwirft ihn ab 1970 zusammen mit Masatoshi Shima, im März 1971 läuft der erste voll funktionsfähige 4004.[q:faggin1996] Er enthält 2.300 Transistoren, verarbeitet vier Bit auf einmal und taktet mit bis zu 740 Kilohertz.[q:intel4004]</p>
<p>Entworfen wird von Hand. Für jede Ebene schneiden Mitarbeiterinnen das Muster stark vergrößert in eine rote Folie namens [g:rubylith|Rubylith] und ziehen die überflüssigen Flächen ab. Das Ergebnis wird fotografisch auf die Größe der [g:maske|Maske] verkleinert.[q:chmrub] Das Rot der Startseite dieser App stammt von dieser Folie.</p>

<h2>Eine Zwischenlösung wird zum Standard</h2>
<p>1978 bringt Intel den 8086 heraus, einen 16-Bit-Prozessor mit rund 29.000 Transistoren. Entworfen wird er in kurzer Zeit von einem kleinen Team um Stephen Morse, eigentlich nur als Übergang bis zu einem ehrgeizigeren Projekt. Dann sucht IBM einen Prozessor für seinen ersten Personal Computer und wählt die Variante 8088.[q:spectrum8088] Am 12. August 1981 kommt der IBM PC auf den Markt.[q:intelpc]</p>
<p>Der Erfolg bindet die ganze Branche. Weil neue Prozessoren alte Programme weiter ausführen müssen, versteht jeder heutige PC-Prozessor noch die Befehle von 1978. Wie das trotz völlig anderem Innenleben gelingt, zeigt das Kapitel über den [k:isa|Befehlssatz]. Den Gegenentwurf liefern ab 1985 schlanke Prozessoren wie der ARM1, dessen Nachfahren heute in fast allen Smartphones stecken.</p>

<h2>Moores Beobachtung</h2>
<p>Schon 1965 trägt Gordon Moore, damals bei Fairchild, für einen Zeitschriftenartikel einige Datenpunkte auf. Die Zahl der Bauelemente je Chip, bei der die Kosten pro Bauelement am niedrigsten sind, hat sich jedes Jahr verdoppelt. Er verlängert die Linie um zehn Jahre.[q:moore1965] 1975 passt er das Tempo auf etwa zwei Jahre an.</p>
<p>Das [g:mooreg|Mooresche Gesetz] ist kein Naturgesetz. Es ist eine Aussage über Wirtschaftlichkeit, die zur gemeinsamen Zielmarke einer ganzen Industrie wurde: Wer langsamer war, verlor den Anschluss.</p>
[lab:trend]
<p>Die vier Kurven erzählen eine Geschichte in zwei Akten.[q:rupp] Bis etwa 2005 steigen Transistorzahl, Takt und Leistung gemeinsam. Danach wächst nur noch die Zahl der Transistoren. Takt und Leistungsaufnahme bleiben stehen, dafür steigt die Zahl der Kerne.</p>

<h2>Der Bruch um 2005</h2>
<p>Den ersten Akt trug eine Regel, die Robert Dennard 1974 formuliert hatte: Verkleinert man einen Transistor und senkt zugleich die Spannung, bleibt die Wärme je Fläche gleich.[q:dennard1974] Doppelt so viele Transistoren bei höherem Takt waren dadurch praktisch kostenlos.</p>
<p>Doch die Spannung lässt sich nicht beliebig senken. Unter ungefähr einem Volt sperren Transistoren nicht mehr richtig, und Leckströme fressen den Gewinn auf.[q:bohr2007] Im Mai 2004 streicht Intel den geplanten Nachfolger des Pentium 4, der noch höher takten sollte, und schwenkt auf Prozessoren mit mehreren Kernen um.[q:tejas] Was genau schiefging, rechnest du im Kapitel über [k:skalierung|Skalierung] nach.</p>

<h2>Was seitdem trägt</h2>
<p>Seit dem Ende des kostenlosen Tempogewinns müssen Architekten entscheiden, wofür sie zusätzliche Transistoren verwenden. Drei Antworten haben sich durchgesetzt:</p>
<ul><li><b>Mehr Kerne</b> für Aufgaben, die sich aufteilen lassen. IBM hatte 2001 mit dem POWER4 den Anfang gemacht.[q:power4]</li><li><b>Spezialisierte Rechenwerke</b> für Grafik, Video und neuronale Netze. Hennessy und Patterson nennen das ein neues goldenes Zeitalter der Rechnerarchitektur.[q:hennessy2019]</li><li><b>Aufteilung in [g:chiplet|Chiplets]</b>, weil sehr große Einzelchips zu teuer werden.[q:naffziger2021]</li></ul>
<div class="tab scroll" style="--min:660px"><table><caption>Sechs Chips aus fünf Jahrzehnten</caption><thead><tr><th>Chip</th><th>Jahr</th><th>Transistoren</th><th>Fläche</th><th>Technik</th><th>Besonderheit</th></tr></thead><tbody>
<tr><td>Intel 4004[q:intel4004]</td><td>1971</td><td>2.300</td><td>12 mm²</td><td>10 µm</td><td>erster kommerzieller Mikroprozessor</td></tr>
<tr><td>ARM1[q:spectrumarm]</td><td>1985</td><td>unter 25.000</td><td>etwa 50 mm²</td><td>3 µm</td><td>Stammvater der Smartphone-Prozessoren</td></tr>
<tr><td>Apple M1[q:applem1]</td><td>2020</td><td>16 Mrd.</td><td>etwa 120 mm²</td><td>5 nm</td><td>gemeinsamer Speicher für alle Einheiten</td></tr>
<tr><td>NVIDIA H100[q:hopper]</td><td>2022</td><td>80 Mrd.</td><td>814 mm²</td><td>4 nm</td><td>nahe an der größten belichtbaren Fläche</td></tr>
<tr><td>Cerebras WSE-3[q:wse3]</td><td>2024</td><td>4 Bio.</td><td>46.225 mm²</td><td>5 nm</td><td>ein Chip aus einem ganzen Wafer</td></tr>
<tr><td>NVIDIA Rubin[q:rubin]</td><td>2026</td><td>336 Mrd.</td><td>zwei Dies</td><td>3 nm</td><td>288 GB HBM4 im Gehäuse</td></tr></tbody></table></div>
<p>Ein Vergleich macht den Fortschritt greifbar: Beim 4004 liegen knapp 200 Transistoren auf einem Quadratmillimeter, beim H100 fast 100 Millionen. Das ist eine Steigerung um das 500.000-Fache.</p>

<h2>Was „5 nm“ nicht bedeutet</h2>
<p>Früher bezeichnete der Name eines Prozesses eine messbare Länge, meist die des [g:gate|Gates]. Seit etwa 2000 stimmt das nicht mehr. In der 5-nm-Klasse gibt die Branchen-Roadmap einen Abstand benachbarter Gates von rund 48 nm und einen kleinsten Leitungsabstand von 36 nm an.[q:spectrumgmt] Die Zahl im Namen ist heute eine Generationsbezeichnung, vergleichbar mit einer Modellnummer. Prozesse verschiedener Hersteller lassen sich daran nicht vergleichen.</p>
<arbeit q="moore1965" titel="Drei Seiten, die eine Industrie prägten">Moores Artikel handelt vor allem von Kosten: Packt man wenige Bauelemente auf einen Chip, ist das Gehäuse teuer. Packt man zu viele darauf, sinkt die Ausbeute. Dazwischen liegt ein Minimum, und genau dieses Minimum verschiebt sich jedes Jahr. Nebenbei sagt er Heimcomputer, Autoelektronik und tragbare Kommunikationsgeräte voraus.</arbeit>`,
  merke: ['Moores Gesetz beschreibt die Zahl der Transistoren, nicht die Geschwindigkeit.', 'Bis etwa 2005 stieg der Takt fast gratis mit, danach begrenzte die Wärme.', 'Prozessnamen wie „3 nm“ sind Produktbezeichnungen, keine Maße.'],
  quiz: [
    { f: 'Was sagt Moores Gesetz in der Fassung von 1975 aus?', a: ['Die Taktfrequenz verdoppelt sich alle zwei Jahre', 'Die Zahl der Bauelemente je Chip verdoppelt sich etwa alle zwei Jahre', 'Der Preis eines Chips halbiert sich jährlich', 'Chips werden jedes Jahr halb so groß'], r: 1, e: 'Es geht um die Zahl der Bauelemente bei minimalen Kosten je Bauelement. Geschwindigkeit war nur eine Folge, solange Dennards Regel galt.' },
    { f: 'Welche Größe steigt in den Messdaten nach 2005 weiter an?', a: ['Taktfrequenz', 'Leistungsaufnahme je Chip', 'Zahl der Transistoren', 'Versorgungsspannung'], r: 2, e: 'Die Transistorzahl wächst weiter exponentiell. Takt und Leistung bleiben ungefähr auf dem Stand von 2005.' },
    { f: 'Ein Prozess heißt „3 nm“. Was folgt daraus?', a: ['Die Gates sind 3 nm lang', 'Die Leitungen sind 3 nm breit', 'Zwischen zwei Transistoren liegen 3 nm', 'Zunächst nur, dass es eine jüngere Generation als „5 nm“ ist'], r: 3, e: 'Seit etwa 2000 ist die Zahl von realen Abmessungen losgelöst. Reale Abstände liegen bei einigen zehn Nanometern.' },
    { f: 'Der 4004 hatte 2.300 Transistoren, der M1 hat 16 Milliarden. Wie viele Verdopplungen liegen dazwischen?', typ: 'zahl', r: 22.7, tol: .8, einheit: 'Verdopplungen', e: '16.000.000.000 ÷ 2.300 ≈ 7 Millionen, und log₂(7 Millionen) ≈ 22,7. Auf 49 Jahre verteilt ergibt das eine Verdopplung alle 2,2 Jahre.' },
    { f: 'Warum schwenkte Intel 2004 auf Mehrkernprozessoren um?', a: ['Programme waren inzwischen alle parallel', 'Höherer Takt führte zu nicht mehr beherrschbarer Abwärme', 'Einzelne Kerne waren zu billig', 'Die Transistoren wurden größer'], r: 1, e: 'Ohne sinkende Spannung wächst die Leistung mit dem Takt. Zwei mäßig getaktete Kerne leisten bei gleicher Wärme mehr als ein sehr schneller.' }
  ]
});
