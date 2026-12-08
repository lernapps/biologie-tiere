# Auftrag: lernapps/apps#406

> Abschrift des Issues vom 2026-12-08. Bei Abweichung gilt das Issue; die gemeinsamen Regeln in .epic/regeln.md gehen dem Issue vor.

## Explainer Biologie: Tiere im Vergleich

> Bauauftrag für einen Explainer im Fach Biologie. Er ist fertig entworfen und kann ohne Rückfrage umgesetzt werden.

**Leitidee:** Ich verstehe, woran ich die Klassen der Wirbeltiere und wichtige Gruppen der Wirbellosen erkenne, wie Tiere an Fortbewegung, Nahrung und Winter angepasst sind und wie der Mensch Haus- und Nutztiere gezüchtet hat.

| | |
|---|---|
| Explainer | Strang-App `biologie/vielfalt` (Strang „Vielfalt und Veränderung von Lebewesen“) |
| Stufen | 5-6, 9-10 |
| Kapitel · Bausteine | 4 · 9 |

## Didaktik
Eine **Steckbrief-Sammlung** mit einer **Vergleichstabelle**, die mit jedem Kapitel wächst: Jede Art bekommt einen Steckbrief (Körperbedeckung, Atmung, Fortpflanzung, Körpertemperatur, Fortbewegung, Nahrung, Winter), jede Zeile der Tabelle ein Merkmal. Durch Vergleichen finden die Kinder selbst die Klassen und die Angepasstheiten („Struktur passt zur Funktion“). Wiederkehrende Arten aus dem Alltag (Hund, Katze, Amsel, Frosch, Forelle, Eidechse, Kuh, Huhn) bilden den Grundstock.

## Abgrenzung
Hier geht es um Tiere ordnen, beschreiben und vergleichen. Nicht hier: die Pflanzen (#407), wie Angepasstheit durch Selektion entstanden ist (#408; hier wird sie nur beschrieben), was eine Art ist und wie Arten entstehen (#408), Arten im Freiland bestimmen und ihre Rolle im Ökosystem (#415), Verhalten und Kommunikation (#416).

## Kapitel

### 1 · Fünf Klassen der Wirbeltiere (5-6)
Ich kann Fische, Amphibien, Reptilien, Vögel und Säugetiere an ihren Merkmalen unterscheiden und ihre Fortpflanzung vergleichen.

*Führt Steckbrief und Vergleichstabelle ein. Die Kinder sortieren Tierkarten selbst und begründen; die Tabelle zeigt danach die Merkmale der Klassen. Die Fortpflanzung (Laich, Ei mit Schale, lebend geboren; Brutpflege) ist eine eigene Zeile.*

Bausteine: [Wirbeltierklassen](https://lernapps.net/apps/map/biologie/c/wirbeltierklassen/) · [Fortpflanzung der Wirbeltiere](https://lernapps.net/apps/map/biologie/c/fortpflanzung-wirbeltiere/)

### 2 · Angepasst an das Leben (5-6)
Ich kann an Beispielen erklären, wie Körperbau und Verhalten von Tieren zu Fortbewegung, Ernährung und Winter passen.

*Greift die Steckbriefe auf: Neue Zeilen für Fortbewegung, Gebiss und Winter. Vergleiche zeigen das Prinzip „Struktur passt zur Funktion“ (Flügel und Röhrenknochen, Raubtier- und Pflanzenfressergebiss, Winterschlaf, Winterruhe, Winterstarre mit Körpertemperatur-Kurve).*

Bausteine: [Angepasstheit an die Fortbewegung](https://lernapps.net/apps/map/biologie/c/angepasstheit-fortbewegung/) · [Angepasstheit an die Ernährung](https://lernapps.net/apps/map/biologie/c/angepasstheit-ernaehrung/) · [Überwinterung](https://lernapps.net/apps/map/biologie/c/ueberwinterung/)

### 3 · Vom Wildtier zum Haus- und Nutztier (5-6)
Ich kann erklären, wie der Mensch durch Züchtung Haus- und Nutztiere gewonnen hat, und Formen der Nutztierhaltung beurteilen.

*Greift die Steckbriefe auf: Wolf und Hund, Wildschwein und Hausschwein nebeneinander; die Kinder wählen über Generationen Tiere mit gewünschten Merkmalen aus (Züchtungsspiel). Die Nutztierhaltung wechselt bewusst zu Fall und Urteil: Haltungsformen vergleichen, eigenes Urteil begründen.*

Bausteine: [Züchtung](https://lernapps.net/apps/map/biologie/c/zuechtung/) · [Nutztierhaltung](https://lernapps.net/apps/map/biologie/c/nutztierhaltung/)

### 4 · Tiere ohne Wirbelsäule (9-10)
Ich kann Wirbellose von Wirbeltieren unterscheiden und den Bau der Insekten beschreiben.

*Greift die Vergleichstabelle auf: Die Spalte „Wirbelsäule“ wird nein, neue Merkmale (Außenskelett, Gliederung, Metamorphose) kommen hinzu. Steckbriefe von Regenwurm, Schnecke, Spinne und Biene; Insekten unter der virtuellen Lupe.*

Bausteine: [Wirbellose](https://lernapps.net/apps/map/biologie/c/wirbellose/) · [Insekten](https://lernapps.net/apps/map/biologie/c/insekten/)

## So gehst du vor
1. **Karte lesen:** [Lernlandkarte für Biologie](https://lernapps.net/apps/map/biologie/) und die Seiten der Bausteine oben. Die Karte sagt, worauf jeder Baustein aufbaut. Was ein Kapitel von außerhalb dieses Explainers braucht, wiederholst du am Anfang dieses Kapitels auf einer kompakten Sammel-Wiederholung (`recap` mit einer Liste von Bausteinen).
2. **Bauen:** ein Explainer im Format 2 mit `strand: biologie/vielfalt`, die Kapitel wie oben, jede Seite nennt ihre Bausteine. Folge den Skills von lernapps/tooling (`lernapps-app`, `lernapps-explainer`, `lernapps-explainer-design`). Wo und mit welchen Werkzeugen du baust, entscheidest du. Die Didaktik oben ist die Richtung; Kapitel darfst du anders schneiden, wenn es didaktisch besser wird, solange alle Bausteine geübt werden.
3. **Prüfen:** `lernapps check` ohne Fehler.
4. **Eintragen:** im Katalog von lernapps.net (Skill `lernapps-listing`), dann dieses Issue mit einem Link auf den Eintrag schließen.

Ändere die Lernlandkarte nicht. Fällt dir an ihr etwas auf, notiere es im Issue „Lernlandkarte: offene Prüfpunkte“ (Label `map-review`).

## Fertig, wenn
- Der Explainer ist gebaut und im Katalog eingetragen; seine Seiten üben alle 9 Bausteine.
- `lernapps check` meldet keine Fehler.
