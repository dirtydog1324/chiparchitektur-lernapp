# chiparchitektur-lernapp

**Chiparchitektur von innen**: eine interaktive Lernapp auf Deutsch über Geschichte, Aufbau und Funktionsweise von Computerchips. 25 Kapitel, 34 Simulationen, Quiz, Lernkarten, Prüfung, Glossar, Zeitleiste und 145 Quellen.

## Starten

`index.html` im Browser öffnen. Es gibt keinen Build-Schritt und keine Abhängigkeiten. Die Schriften lädt die Seite von Google Fonts, ohne Internet greift sie auf Systemschriften zurück.

Der Lernstand wird im jeweiligen Browser gespeichert (`localStorage`).

## Aufbau

| Ort | Inhalt |
|---|---|
| `index.html` | Grundgerüst, lädt alle Skripte in fester Reihenfolge |
| `css/app.css` | Gestaltung, heller und dunkler Modus |
| `js/kern.js` | Hilfsfunktionen, Formelsatz, Bedienelemente, Speicherung |
| `js/app.js` | Navigation, Quiz, Lernkarten, Prüfung, Suche |
| `js/kapitel/` | Texte und Quizfragen der sechs Teile |
| `js/labs/` | Simulationen |
| `js/daten/` | Quellen, Glossar, Zeitleiste, Messreihen |
| `js/abbildungen.js` | feste Zeichnungen |

## Daten

Die Messreihen in `js/daten/trend.js` stammen aus [50 Years of Microprocessor Trend Data](https://github.com/karlrupp/microprocessor-trend-data) von Karl Rupp, Lizenz [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Bis 2010 erhoben von M. Horowitz, F. Labonte, O. Shacham, K. Olukotun, L. Hammond und C. Batten. Werte gerundet, Transistoren in Stück umgerechnet.
