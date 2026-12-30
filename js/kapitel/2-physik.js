kapitel({
  id: 'halbleiter', teil: 'physik', titel: 'Silizium und seine Störstellen',
  frage: 'Wie macht man aus einem Kristall, der kaum leitet, ein Material mit einstellbarer Leitfähigkeit?',
  ziele: ['Elektronen und Löcher unterscheiden', 'die Wirkung von Phosphor und Bor erklären', 'beschreiben, warum ein pn-Übergang nur in einer Richtung leitet'],
  html: String.raw`
<h2>Weder Leiter noch Isolator</h2>
<p>Jedes Siliziumatom hat vier Außenelektronen und teilt sie mit vier Nachbarn. So entsteht ein Kristall, in dem alle Elektronen gebunden sind. Ganz ohne Wärme wäre er ein Isolator.</p>
<p>Um ein Elektron aus seiner Bindung zu lösen, braucht es eine Mindestenergie. Diese Bandlücke beträgt bei Silizium rund 1,12 Elektronenvolt.[q:sze2021] Bei einem Isolator wie Siliziumdioxid sind es etwa 9, bei Metallen gibt es keine Lücke. Im [g:baendermodell|Bändermodell] heißt der Bereich der gebundenen Elektronen Valenzband, der Bereich der frei beweglichen Leitungsband.</p>
<p>Bei Raumtemperatur reicht die Wärme aus, um einige wenige Elektronen zu lösen: ungefähr 10¹⁰ in jedem Kubikzentimeter. Das klingt viel, verteilt sich aber auf 5 · 10²² Atome. Auf fünf Billionen Atome kommt also gerade ein freies Elektron.</p>
<p>Jedes gelöste Elektron hinterlässt eine Lücke, ein [g:loch|Loch]. Rückt ein Nachbarelektron nach, wandert die Lücke weiter. Das Loch verhält sich dabei wie eine bewegliche positive Ladung.</p>

<h2>Ein Fremdatom unter Millionen</h2>
<p>Der entscheidende Kniff heißt [g:dotierung|Dotierung]. Man ersetzt einzelne Siliziumatome durch Atome mit einem Elektron mehr oder weniger:</p>
<ul><li><b>Phosphor oder Arsen</b> bringen fünf Außenelektronen mit. Das fünfte ist fast frei. Das Material heißt n‑dotiert, weil negative Ladungsträger überwiegen.</li><li><b>Bor</b> bringt nur drei mit. In der unvollständigen Bindung entsteht ein bewegliches Loch. Das Material heißt p‑dotiert.</li></ul>
[lab:dotierung]
<p>Schon ein Phosphoratom auf fünf Millionen Siliziumatome hebt die Leitfähigkeit um mehr als das Hunderttausendfache. Deshalb muss das Ausgangsmaterial so extrem rein sein: Jede unbeabsichtigte Verunreinigung würde die gewollte Dotierung überdecken.</p>
<tief titel="Das Massenwirkungsgesetz">
<p>Elektronen und Löcher vernichten sich gegenseitig, wenn sie sich treffen. Im Gleichgewicht stellt sich ein festes Produkt ein:</p>
<F note="n und p sind die Dichten von Elektronen und Löchern, n mit Index i die Eigenleitungsdichte des reinen Materials.">n \cdot p = n_i^2 \quad n_i \propto T^{3/2} \, \exp(-\frac{E_g}{2 k T})</F>
<p>Dotiert man mit 10¹⁶ Phosphoratomen je Kubikzentimeter, gibt es 10¹⁶ freie Elektronen, aber nur noch 10⁴ Löcher. Die Exponentialfunktion erklärt auch, warum Chips bei hoher Temperatur Probleme bekommen: Die Eigenleitung holt die Dotierung irgendwann ein.</p></tief>

<h2>Wenn p und n sich berühren</h2>
<p>Bringt man p- und n‑Gebiet zusammen, wandern Elektronen in das p‑Gebiet und Löcher in das n‑Gebiet. Sie löschen sich an der Grenze aus. Zurück bleiben die ortsfesten geladenen Fremdatome: negativ auf der p‑Seite, positiv auf der n‑Seite. Sie erzeugen ein elektrisches Feld, das weiteres Wandern stoppt. An der Grenze liegt nun eine Zone ohne bewegliche Ladungsträger, die Sperrschicht.</p>
[lab:pn]
<p>Eine äußere Spannung verschiebt dieses Gleichgewicht. Plus an der p‑Seite schwächt das innere Feld, ab etwa 0,6 bis 0,7 Volt fließt kräftig Strom. Plus an der n‑Seite verstärkt es, die Sperrschicht wird breiter. Der [g:pn|pn-Übergang] ist ein Ventil für Strom, also eine Diode. Die Theorie dazu veröffentlichte William Shockley 1949, zusammen mit dem Entwurf eines Transistors aus zwei solchen Übergängen.[q:shockley1949]</p>
<p>Für Chips ist die Sperrrichtung mindestens so wichtig wie die Durchlassrichtung. Gesperrte pn-Übergänge isolieren Milliarden Transistoren gegen das gemeinsame Siliziumsubstrat, auf dem sie alle sitzen.</p>
<tief titel="Die Diodengleichung">
<F note="Bei Raumtemperatur ist kT/q rund 26 mV. Alle 60 mV mehr Spannung verzehnfachen den Strom.">I = I_S \cdot (\exp(\frac{q V}{k T}) - 1)</F>
<p>Diese 60 Millivolt je Zehnerpotenz begegnen dir beim Transistor wieder. Sie folgen allein aus der Wärmebewegung der Elektronen und sind eine der härtesten Grenzen der heutigen Technik.</p></tief>`,
  merke: ['Reines Silizium leitet bei Raumtemperatur kaum. Dotierung bestimmt, wie viele und welche Ladungsträger es gibt.', 'n‑dotiert heißt überwiegend Elektronen, p‑dotiert überwiegend Löcher.', 'Ein pn-Übergang leitet in einer Richtung und isoliert in der anderen.'],
  quiz: [
    { f: 'Welche Ladungsträger überwiegen in Silizium, das mit Bor dotiert ist?', a: ['Elektronen', 'Löcher', 'Beide gleich', 'Boratome'], r: 1, e: 'Bor hat nur drei Außenelektronen. In der vierten Bindung fehlt eines, es entsteht ein Loch. Das Material ist p‑dotiert.' },
    { f: 'Was passiert mit reinem Silizium, wenn es wärmer wird?', a: ['Es leitet schlechter, wie ein Metall', 'Die Leitfähigkeit bleibt gleich', 'Es leitet besser, weil mehr Elektronen aus Bindungen gelöst werden', 'Es wird p‑leitend'], r: 2, e: 'Mehr Wärme löst mehr Elektron-Loch-Paare. Bei Metallen ist es umgekehrt, dort behindern stärkere Gitterschwingungen den Strom.' },
    { f: 'Warum wird die Sperrschicht in Sperrrichtung breiter?', a: ['Die äußere Spannung zieht bewegliche Ladungsträger von der Grenze weg', 'Die Atome bewegen sich', 'Es werden zusätzliche Fremdatome eingebaut', 'Der Kristall dehnt sich aus'], r: 0, e: 'Plus an der n‑Seite zieht Elektronen weg von der Grenze, Minus an der p‑Seite die Löcher. Mehr ortsfeste Ladung bleibt unbedeckt.' },
    { f: 'In einem Kubikzentimeter sind 10¹⁶ Elektronen frei, die Eigenleitungsdichte beträgt 10¹⁰. Wie viele Löcher gibt es? Gib den Zehnerexponenten an.', typ: 'zahl', r: 4, tol: .01, einheit: '(Exponent von 10)', e: 'n · p = nᵢ² = 10²⁰. Geteilt durch 10¹⁶ ergibt 10⁴ Löcher.' }
  ]
});

kapitel({
  id: 'mosfet', teil: 'physik', titel: 'Der MOSFET',
  frage: 'Wie schaltet eine Spannung einen Strom, ohne ihn zu berühren?',
  ziele: ['Source, Drain, Gate und Kanal benennen', 'gesperrten, linearen und gesättigten Betrieb unterscheiden', 'erklären, warum ein Transistor nie ganz aus ist'],
  html: String.raw`
<h2>Ein Kondensator mit Nebenwirkung</h2>
<p>MOSFET steht für Metall-Oxid-Halbleiter-Feldeffekttransistor.[q:sze2021] Der Name beschreibt den Aufbau von oben nach unten: eine leitende Elektrode, eine Isolierschicht, darunter Silizium. Zusammen bilden sie einen Kondensator.</p>
<p>Links und rechts davon liegen zwei stark n‑dotierte Inseln in p‑Silizium, [g:sourcedrain|Source und Drain] genannt. Zwischen ihnen gibt es zunächst keinen Weg: Egal wie man die Spannung anlegt, einer der beiden pn-Übergänge sperrt.</p>
<p>Legt man nun eine positive Spannung an das [g:gate|Gate], passiert dasselbe wie bei jedem Kondensator. Auf der Gegenseite sammelt sich negative Ladung. Erst werden die Löcher unter dem Oxid verdrängt, dann strömen Elektronen aus den n‑Inseln nach. Ab der [g:schwelle|Schwellspannung] sind es so viele, dass direkt unter dem Oxid eine dünne n‑leitende Schicht entsteht. Diese [g:inversion|Inversionsschicht] verbindet Source und Drain: Der Schalter ist zu.</p>
[lab:mosfet]

<h2>Drei Betriebszustände</h2>
<ul><li><b>Gesperrt:</b> Die Gate-Spannung liegt unter der Schwelle. Es fließt nur ein winziger Leckstrom.</li><li><b>Linear:</b> Der Kanal reicht durch bis zum Drain. Der Strom wächst mit der Drain-Spannung, der Transistor verhält sich wie ein einstellbarer Widerstand.</li><li><b>Sättigung:</b> Die Drain-Spannung ist so hoch, dass der Kanal kurz vor dem Drain abgeschnürt ist. Mehr Spannung bringt kaum mehr Strom.</li></ul>
<p>In digitalen Schaltungen interessieren vor allem die beiden Endlagen: ganz aus und ganz an. Beim Umschalten durchläuft der Transistor aber alle Zustände. Wie schnell das geht, hängt davon ab, wie viel Strom er im eingeschalteten Zustand liefert, denn damit muss er die Kapazitäten der angeschlossenen Leitungen und Gates umladen.</p>
<tief titel="Die Gleichungen des Langkanal-Transistors">
<p>Mit der Beweglichkeit µ, der Oxidkapazität je Fläche, der Kanalbreite W und der Länge L gilt im linearen Bereich:</p>
<F>I_D = \mu C_{ox} \frac{W}{L} [(V_{GS} - V_T) V_{DS} - \frac{V_{DS}^2}{2}]</F>
<p>und in der Sättigung:</p>
<F note="Breiter und kürzer bedeutet mehr Strom. Deshalb macht Schrumpfen Transistoren schneller.">I_D = \frac{1}{2} \mu C_{ox} \frac{W}{L} (V_{GS} - V_T)^2</F>
<p>Bei heutigen Kanallängen erreichen die Elektronen ihre Höchstgeschwindigkeit, bevor der Kanal abgeschnürt wird. Der Strom wächst dann eher linear als quadratisch mit der Gate-Spannung.[q:weste]</p></tief>

<h2>Nie ganz aus</h2>
<p>Schalte das Labor auf die logarithmische Ansicht. Unterhalb der Schwelle verschwindet der Strom nicht, er fällt nur exponentiell. Der Grund ist die Wärme: Einige Elektronen haben immer genug Energie, um die Barriere zwischen Source und Kanal zu überwinden.</p>
<p>Wie steil der Strom fällt, ist nach unten begrenzt. Bei Raumtemperatur braucht ein herkömmlicher Feldeffekttransistor mindestens 60 Millivolt Gate-Spannung, um den Strom auf ein Zehntel zu senken.[q:ionescu2011] Will man zwischen „an“ und „aus“ einen Faktor von einer Million, sind also mindestens 0,36 Volt nötig. Dazu kommt Reserve für hohen Durchlassstrom und Fertigungsschwankungen. Deshalb ist die Versorgungsspannung seit etwa 2005 kaum noch gesunken.</p>
<h2>Das Gegenstück</h2>
<p>Tauscht man alle Dotierungen, erhält man den p‑Kanal-Transistor. Er leitet bei niedriger Gate-Spannung und sperrt bei hoher. Ein n- und ein p‑Kanal-Transistor mit gemeinsamem Gate bilden den Grundbaustein von [g:cmos|CMOS]. Was sich daraus bauen lässt, zeigt der Teil über [k:gatter|digitale Logik].</p>
<arbeit q="ionescu2011" titel="Lässt sich die 60-Millivolt-Grenze umgehen?">Adrian Ionescu und Heike Riel beschreiben in dieser Übersicht einen Ausweg: den Tunnel-Feldeffekttransistor. Bei ihm springen Elektronen nicht mit Wärmeenergie über eine Barriere, sondern tunneln quantenmechanisch hindurch. Die Grenze von 60 mV gilt dann nicht mehr. Im Idealfall wäre bis zu hundertmal weniger Leistung nötig. Das Problem ist bis heute der zu geringe Durchlassstrom.</arbeit>`,
  merke: ['Das Gate wirkt allein über sein elektrisches Feld. In das Gate selbst fließt im Ruhezustand kein Strom.', 'Ab der Schwellspannung bildet sich eine dünne leitende Schicht zwischen Source und Drain.', 'Je Zehnerpotenz weniger Leckstrom braucht es bei Raumtemperatur mindestens 60 mV. Das begrenzt, wie weit die Spannung sinken kann.'],
  quiz: [
    { f: 'Was geschieht unter dem Gate, wenn die Schwellspannung überschritten wird?', a: ['Elektronen fließen vom Gate in das Silizium', 'Es entsteht eine leitende Schicht aus Elektronen', 'Das Oxid wird leitend', 'Die Dotierung ändert sich dauerhaft'], r: 1, e: 'Das Feld zieht Elektronen an die Grenzfläche. Durch das Oxid fließt kein Strom.' },
    { f: 'Ein Transistor soll zwischen „an“ und „aus“ einen Stromunterschied von 10⁵ erreichen. Wie viel Gate-Spannung ist bei idealen 60 mV je Dekade mindestens nötig?', typ: 'zahl', r: 300, tol: 1, einheit: 'mV', e: 'Fünf Zehnerpotenzen mal 60 mV sind 300 mV.' },
    { f: 'Woran erkennst du die Sättigung?', a: ['Der Strom ist null', 'Der Strom steigt trotz höherer Drain-Spannung kaum noch', 'Das Gate wird heiß', 'Der Strom kehrt sich um'], r: 1, e: 'Der Kanal ist vor dem Drain abgeschnürt. Der Strom hängt dann vor allem von der Gate-Spannung ab.' },
    { f: 'Welche Änderung liefert bei gleicher Spannung mehr Strom?', a: ['Kanal länger machen', 'Oxid dicker machen', 'Kanal kürzer machen', 'Schwellspannung erhöhen'], r: 2, e: 'Der Strom ist proportional zu W geteilt durch L. Ein kürzerer Kanal liefert mehr Strom.' }
  ]
});

kapitel({
  id: 'skalierung', teil: 'physik', titel: 'Skalierung und neue Transistorformen',
  frage: 'Was passiert, wenn man einen Transistor immer weiter verkleinert?',
  ziele: ['die Leistung eines Chips aus Kapazität, Spannung und Takt berechnen', 'das Ende der Dennard-Skalierung begründen', 'Planar, FinFET, Nanosheet und CFET unterscheiden'],
  html: String.raw`
<h2>Wohin die Energie geht</h2>
<p>Jedes Mal, wenn ein Signal von 0 auf 1 wechselt, wird eine kleine Kapazität geladen, beim Wechsel zurück fließt die Ladung zur Masse ab. Diese Energie wird vollständig zu Wärme. Aufsummiert über einen Chip ergibt sich die dynamische Leistung:</p>
<F note="α ist der Anteil der Schaltungen, die in einem Takt tatsächlich umschalten, C ihre Kapazität, V die Versorgungsspannung, f die Taktfrequenz.">P_{dyn} = \alpha \cdot C \cdot V^2 \cdot f</F>
<p>Die Spannung geht quadratisch ein. Eine Absenkung um 10 Prozent spart fast 20 Prozent Energie. Darum regeln Prozessoren ihre Spannung ständig nach.</p>

<h2>Dennards Regel und ihr Ende</h2>
<p>1974 untersuchen Robert Dennard und Kollegen bei IBM, was geschieht, wenn man alle Abmessungen und die Spannung eines MOSFET um denselben Faktor verkleinert. Das elektrische Feld bleibt dann überall gleich, der Transistor funktioniert wie zuvor, nur kleiner, schneller und sparsamer.[q:dennard1974]</p>
[lab:dennard]
<p>Zwei Hindernisse beendeten diese Ära.[q:bohr2007] Zum einen lässt sich die [g:schwelle|Schwellspannung] nicht beliebig senken, weil jeder Schritt den [g:leckstrom|Leckstrom] vervielfacht. Zum anderen war das Gate-Oxid nach drei Jahrzehnten nur noch gut einen Nanometer dick, wenige Atomlagen. Elektronen tunnelten einfach hindurch.</p>
<p>Seither gilt: Es passen weiterhin mehr Transistoren auf den Chip, aber man kann nicht alle gleichzeitig mit vollem Takt betreiben. Eine viel beachtete Studie sagte 2011 voraus, dass bei 8 nm mehr als die Hälfte eines Chips dunkel bleiben müsse.[q:esmaeilzadeh2011] Das Schlagwort dafür ist [g:darksilicon|Dark Silicon].</p>

<h2>Tricks mit Material</h2>
<p>Bevor sich die Form änderte, änderte sich das Material. Gestrecktes oder gestauchtes Silizium lässt Ladungsträger schneller laufen. 2007 ersetzte Intel bei 45 nm das Siliziumdioxid durch einen Isolator auf Hafniumbasis und das Polysilizium-Gate durch Metall.[q:mistry2007] Ein solches [g:highk|High-k-Dielektrikum] wirkt auf den Kanal wie ein sehr dünnes Oxid, ist aber mehrere Nanometer dick und hält Elektronen zurück.</p>

<h2>Das Gate greift um den Kanal</h2>
<p>Das zweite Problem war geometrisch. Bei kurzem Kanal zieht nicht nur das Gate, sondern auch der Drain an den Ladungsträgern. Tief im Silizium, weit weg vom Gate, entstehen Leckpfade. Die Lösung: den Kanal dünn machen und das Gate von mehreren Seiten zugreifen lassen.</p>
[lab:formen]
<p>Der [g:finfet|FinFET] geht auf Arbeiten in Berkeley zurück, die im Jahr 2000 funktionierende Transistoren mit 17 nm Gatelänge zeigten.[q:hisamoto2000] Intel brachte das Prinzip ab Ende 2011 in Serie.[q:auth2012] Nanosheets, also gestapelte flache Kanäle mit [g:gaa|Gate-all-around], stellte ein Team um IBM 2017 als Nachfolger vor.[q:loubet2017] Samsung begann 2022 mit der Fertigung,[q:samsung3] TSMC Ende 2025.[q:tsmcn2]</p>
<p>Der nächste Schritt könnte der [g:cfet|CFET] sein. TSMC hat 2023 gestapelte Transistoren mit 48 nm Gate-Abstand gezeigt.[q:liao2023] Bis zur Serie werden noch Jahre vergehen.</p>

<h2>Strom von der Rückseite</h2>
<p>Je kleiner die Transistoren, desto enger wird es in den Leitungsebenen darüber. Dicke Versorgungsleitungen und feine Signalleitungen konkurrieren um denselben Platz. Intel hat deshalb in der Generation 18A die Stromversorgung auf die Rückseite des Wafers verlegt.[q:intel18a] Bei einem Testchip sank der Spannungsabfall um mehr als 30 Prozent, der Takt stieg um 6 Prozent.[q:hafez2023]</p>
[fig:rueckseite]
<arbeit q="dennard1974" titel="Die Regel, auf der eine Industrie aufbaute">Dennard und fünf Kollegen fertigen Transistoren mit etwa 1 µm Kanallänge, damals ein Fünftel des Üblichen. In einer Tabelle listen sie auf, wie sich jede Größe mit dem Faktor κ verändert. Die letzte Zeile, Leistung je Fläche, enthält schlicht eine 1.</arbeit>`,
  merke: ['Leistung = Aktivität × Kapazität × Spannung² × Takt.', 'Solange die Spannung mitschrumpfte, blieb die Wärme je Fläche konstant. Leckströme beendeten das um 2005.', 'Neue Bauformen erhöhen die Zahl der Seiten, von denen das Gate den Kanal steuert: eine, drei, vier.'],
  quiz: [
    { f: 'Die Spannung eines Prozessors sinkt von 1,0 V auf 0,8 V, alles andere bleibt gleich. Auf wie viel Prozent sinkt die dynamische Leistung?', typ: 'zahl', r: 64, tol: .5, einheit: '%', e: 'Die Spannung geht quadratisch ein: 0,8² = 0,64.' },
    { f: 'Warum endete die Dennard-Skalierung?', a: ['Transistoren ließen sich nicht mehr verkleinern', 'Spannung und Schwellspannung konnten nicht weiter sinken, ohne dass der Leckstrom stark anstieg', 'Es gab nicht genug Silizium', 'Kupferleitungen waren zu teuer'], r: 1, e: 'Verkleinert wurde weiterhin. Doch ohne sinkende Spannung steigt die Leistung je Fläche.' },
    { f: 'Welchen Vorteil hat der Nanosheet-Transistor gegenüber dem FinFET?', a: ['Er braucht kein Gate', 'Das Gate umschließt den Kanal vollständig, und die Breite ist frei wählbar', 'Er arbeitet ohne Dotierung', 'Er ist einfacher zu fertigen'], r: 1, e: 'Beim FinFET bleibt die Unterseite offen, und die Stromstärke lässt sich nur in ganzen Finnen wählen. Die Fertigung von Nanosheets ist sogar aufwendiger.' },
    { f: 'Wozu dient die Stromversorgung von der Rückseite?', a: ['Sie kühlt den Chip', 'Sie ersetzt die Batterie', 'Sie trennt Versorgungs- und Signalleitungen und senkt den Spannungsabfall', 'Sie macht Transistoren kleiner'], r: 2, e: 'Vorn wird Platz für Signale frei, hinten können dicke, kurze Leitungen den Strom verlustarm heranführen.' },
    { f: 'Was leistet ein High-k-Dielektrikum?', a: ['Es leitet Strom besser als Kupfer', 'Es wirkt elektrisch wie ein sehr dünnes Oxid, ist aber dick genug, um Tunnelströme zu bremsen', 'Es macht den Kanal länger', 'Es ersetzt das Silizium'], r: 1, e: 'Die höhere Dielektrizitätskonstante erlaubt bei gleicher Kapazität eine dickere Schicht.' }
  ]
});
