---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Explainer „Tiere im Vergleich“ (Biologie, Strang `biologie/vielfalt`, Epic lernapps/apps#417, Issue #406). Welle 1 (Klasse
5-6) ist gebaut: drei Kapitel. Kapitel 4 (Stufe 9-10) kommt als Inkrement.

## Curriculum

- Fach Biologie, Klasse 5-6, kein Bundesland. Orientierung sind die Lernlandkarte (`https://lernapps.net/apps/map/biologie.json`) und
  die KMK-Bildungsstandards Biologie 2024. Die Karte gibt die Reihenfolge.
- Gebaut sind die 7 Bausteine der Stufe 5-6. Offen für Welle 3 (Klasse 9-10): Kapitel `ohne-wirbelsaeule` mit
  `wirbellose` und `insekten`.

## Competencies

Kapitel `wirbeltiere` (Fünf Klassen der Wirbeltiere)
- `wirbeltierklassen`: „Ich kann die fünf Wirbeltierklassen an Körperbedeckung, Atmung, Körpertemperatur und Fortpflanzung unterscheiden und ein Tier einer Klasse zuordnen.“ Seiten `steckbrief` (Felder, Wirbelsäule: `beobachtung-feld`, `viele-wirbel`, `wirbelsaeule-aufgabe`, `skelett-ohne-beine`, `klasse-bestimmen`), `klassen` (`klassen-beschreibung`, `feuchte-haut`, `sonnenstein`, `temperaturmessung`, `temperatur-gleich`) und `grenzfaelle` (`taeuschend-zuordnen`, `seehund-klasse`, `pinguin-merkmale`, `meeresschildkroete`, `saeugetiere-zaehlen`).
- `fortpflanzung-wirbeltiere`: „Ich kann Fortpflanzung und Entwicklung von Wirbeltieren vergleichen, zum Beispiel äußere und innere Befruchtung, Metamorphose, Nesthocker und Nestflüchter.“ Seite `fortpflanzung` (`froschentwicklung`, `viele-eier`, `teich-fruehjahr`, `ei-an-land`, `fohlen`, `ueberlebende`, Zahl: Eier für 10 erwachsene Fische).

Kapitel `angepasst` (Angepasst an das Leben); beginnt mit der Sammel-Wiederholung `recap-skelett` (`recap: biologie/skelett`, Baustein aus biologie-koerper)
- `angepasstheit-fortbewegung`: „… Körperbau von Fischen, Vögeln und Säugetieren an die Fortbewegung im Wasser, in der Luft oder an Land …“ Seite `fortbewegung` (`bau-nutzen`, `pinguin-schwimmt`, `gepard-beine`, `vogel-fehler`).
- `angepasstheit-ernaehrung`: Gebiss und Verdauung von Pflanzen- und Fleischfressern. Seite `ernaehrung` (`gebiss-aufgabe`, `unbekanntes-tier`, `kuh-frisst-viel`, `schneidezaehne-kuh`).
- `ueberwinterung`: Kältestarre, Winterschlaf, Winterruhe, Vogelzug. Seite `winter` (`winter-weg`, `drei-tiere-winter`, `igel-geweckt`, `schwalbe-spatz`).

Kapitel `haustiere` (Vom Wildtier zum Haus- und Nutztier)
- `zuechtung`: Seite `zuechtung` (`wild-haus`, `zwei-herden`, `zahmes-wildschwein`, `zuechtung-aussagen`).
- `nutztierhaltung`: Seite `nutztierhaltung` (`fakt-oder-wertung`, `freiland-missverstanden`, `zwei-betriebe`, `stallflaeche` als `number`, `urteil-eier` als `open-task`).

## Content structure

- Pro Seite eine Datei `src/<kapitel>/<seite>.yaml`, Kopf `title`, `description`, `competencies`, `scope` (alles oder nichts, auch `src/app.yaml` hat `scope`). Abschnitte mit festen ids: `ziel` (Szene Klasse 6b, dann Kasten „Nach dieser Seite kannst du“), `einstieg` (beobachten oder vergleichen, ohne einen Zusammenhang zu verraten, den erst die Erklärung bringt), `erklaerung` (Titel als Aussage; Tabelle „Bau, Grund und Aufgabe“ mit „weil …, darum …“, Definitionen, ein Absatz mit „Der Vergleich passt nur …“, Kasten „Merke“), `uebung` („Aufgaben“, 4 bis 6, mindestens die Hälfte anwenden oder deuten), `ausblick` (zurück zur Szene, offene Frage der nächsten Seite).
- Jede Seite erklärt Bau, Aufgabe und Grund vor der ersten Frage (Tabelle `.vibe/research/struktur-funktion.md`).
- Figuren: Klasse 6b legt eine Steckbriefmappe an: Frau Berg (Lehrerin), Jona, Selin, Mia (Kinder, Klasse 6). Nur Namen, kein Bild, kein Alter außer „Klasse 6“.
- Der Steckbrief ist das wiederkehrende Bild: Karte = Kasten `example` „Die Tierkarte des …“ mit `figure` (Foto) und einer Liste „**Feld:** Wert“. Felder in fester Reihenfolge: Klasse, Lebensraum, Körperbedeckung, Atmung, Körpertemperatur, Fortpflanzung; ab Kapitel 2 Fortbewegung, Nahrung, Winter. Der Vergleich ist die Komponente `Steckbriefvergleich` (zwei Tiere wählbar, Zeilen = Felder, höchstens 3 Spalten).

## Terminology

- Wirbeltier, Klasse (Fische, Amphibien, Reptilien, Vögel, Säugetiere), Steckbrief, Körperbedeckung, Atmung (Kiemen, Lunge), Körpertemperatur (wechselwarm, gleichwarm), Fortpflanzung, Angepasstheit (nicht „Anpassung“), Winterstarre, Winterschlaf, Winterruhe, Vogelzug, Züchtung, Rasse, Nutztier, tiergerecht.
- „Fische“ im Schulsinn (alle Wirbeltiere mit Kiemen und Flossen); ein Satz auf `klassen` weist darauf hin, dass die Forschung dort mehrere Gruppen unterscheidet.
- Anrede „du“. Einheiten mit Leerzeichen (40 °C), Dezimalkomma.
- Jeder Begriff steht im Glossar genau einmal (`definition`-Block auf der Seite, auf der er zuerst vorkommt). Auf anderen Seiten wird er im Text in einem Halbsatz erklärt, nicht noch einmal als `definition` (der Build bricht bei doppelten Begriffen ab).

## Exercise patterns

- Zuordnen (`matching`) von Beobachtungen zu Klassen, Feldern, Wegen: die linke Seite beschreibt (kein Name des Tieres), z. B. `klassen/klassen-beschreibung`. Brauchen zwei Merkmale zusammen.
- Fall deuten (`single-choice`): ein neues Tier oder eine Beobachtung, jede Option mit `info`, z. B. `klassen/feuchte-haut`, `grenzfaelle/seehund-klasse`.
- Daten deuten (`single-choice` oder `number` mit `material` Tabelle): `klassen/temperaturmessung`, `klassen/temperatur-gleich`, `haustiere/zuechtung/zwei-herden`.
- Fehler finden (`multiple-choice`): `grenzfaelle/pinguin-merkmale`.
- Fall und Urteil: `nutztierhaltung` (Fakt oder Wertung, Gründe, `open-task` mit Punkten).
- Regeln für die Optionen: gleich lang (die richtige nicht die längste), die richtige nicht immer an Platz 1, keine Wörter der Frage in der richtigen Option, kein „immer/nie“ nur in falschen, falsche Optionen sind Fehlvorstellungen von Kindern (Delfin = Fisch, Fledermaus = Vogel, Freiland = draußen in der Natur, Tiere ändern sich im Leben und vererben das).

## Figures

- Fotos von iNaturalist (CC0, CC BY, CC BY-SA, Lizenzfilter, research grade) oder Wikimedia Commons: Dateien in `src/images/`, Blockfelder `source` (Link auf die Beobachtung), `author`, `licence` (SPDX, z. B. `CC-BY-4.0`, `CC0-1.0`). Breite höchstens 1280 px, unter 300 kB. Keine Tiere, die tot, verletzt oder in Not wirken. Keine Studioaufnahmen auf weißem Grund (oft tote Tiere).
- Eigene Zeichnungen (KI erstellt, Urheber im Nachweis Oliver Jägle, CC-BY-SA-4.0): `frosch-entwicklung.svg`, `bone-cross-section.svg`. Kein Text im SVG, Beschriftung über `labelled-figure` mit Legende, unten rechts frei fürs Abzeichen.
- Komponenten (alle mit `nojs`, 360 px geprüft): `Steckbriefvergleich` (zwei Tiere wählbar), `Koerpertemperaturkurve` (Jahreskurve, vereinfachte Beispielwerte), `Zuechtungsspiel` (acht Hennen, fünf Generationen, Auswahl).

## Sources

- Klexikon (CC BY-SA 4.0): Wirbeltiere, Fische, Amphibien, Reptilien, Vögel, Säugetiere, Winterschlaf, Zucht, Schweine, Hühner, Hunde, Wolf, Raubtiere, Wiederkäuer, Pinguine, Gepard. Fakten übernommen, Sätze selbst geschrieben.
- Haltungsformen und Besatzdichten von Legehennen: Kennzeichnung von Eiern und deren Verpackungen (Landesamt für Verbraucherschutz und Ernährung NRW, Stand 31.03.2025, https://www.lave.nrw.de/system/files/media/document/file/kennzeichnung-von-eiern.pdf) und Kennzeichnungspflicht für Eier (Bayerische Landesanstalt für Landwirtschaft).
- Bio-Auslauf (mindestens 4 m² je Huhn) nur über Sekundärquellen bestätigt (Fachprüfer: Hohenheim, Land schafft Leben); Körpertemperaturen der Tiere in der Kurve sind vereinfachte Modellwerte.

## Adding a chapter or round

1. Baustein in der Karte lesen (`requires`), fehlende Voraussetzungen als `recap` an den Kapitelanfang.
2. Datei `src/<kapitel>/<seite>.yaml` anlegen, Seite in `chapter.yaml` unter `pages` eintragen, Kapitel in `src/app.yaml` unter `chapters`.
3. Erst Bau, Grund und Aufgabe erklären, dann 4 bis 6 Übungen nach den Mustern oben; Tabelle in `.vibe/research/struktur-funktion.md` ergänzen.
4. Den Steckbrief um die neuen Felder erweitern (Props der Komponente `Steckbriefvergleich`).
5. 1 bis 3 ihrer Übungen in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt.
6. `npx vp check --fix`, `npx vp build`, `npx --no -- lernapps check`, Prüfer (Lernende und Fachprüfer) laufen lassen, Commit.

## Rules learned from mistakes

- Eine Tabelle in einem Kasten läuft bei 360 px über: Tierkarte als Liste „Feld: Wert“, nicht als Tabelle.
- Ein Studiofoto auf weißem Grund kann ein totes Tier zeigen: nur Fotos lebender Tiere in ihrer Umgebung.
- Die richtige Option war bei jeder neuen Übung zuerst die längste: nach dem Schreiben Längen und Plätze mit einem Skript prüfen.
- Ein Begriff darf im Glossar nur einmal stehen: auf späteren Seiten im Text erklären statt `definition`.
- Prüfer fanden in der Musterseite Übungen, die sich durch Schlüsselwörter der Seite lösen ließen: Fälle ohne die Merkmalswörter der Tabelle schreiben (neues Tier, Daten, Vorhersage).
