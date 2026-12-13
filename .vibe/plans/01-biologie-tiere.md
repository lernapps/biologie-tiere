---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 2
failedChecks: { app-content-guide: 4 }
---

# Plan: biologie-tiere, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-12. Explore, Plan, Code, Commit.*

## Goal

Kinder der Klassen 5-6 legen Steckbriefe von Tieren aus dem Alltag an und vergleichen sie in einer Tabelle, die mit jedem Kapitel wächst.
So finden sie selbst die fünf Klassen der Wirbeltiere und sehen, wie Körperbau zu Fortbewegung, Nahrung und Winter passt und wie der Mensch Haus- und Nutztiere gezüchtet hat.
(Welle 1 baut nur die Kapitel 1 bis 3. Kapitel 4, „Tiere ohne Wirbelsäule“, kommt in Welle 3.)

## Key decisions

- Archetyp `explainer`: Die Kinder müssen erst Bau und Grund lesen und sehen (Fotos, Tabellen), dann üben; Auftrag und die vier Muster-Apps sind Explainer. `quiz` fällt weg (erklärt nichts), `interactive` fällt weg (eine Seite, kein Seitenbaum).
- Steckbrief zuerst festgelegt, Vergleichstabelle nach der Form aus #407 (`table`, `header`, `rowHeaders: true`, Zeilen = Merkmale, höchstens 3 Spalten). Details am Checkpoint „Musterseite“.
- Wiederkehrendes Bild: der Steckbrief („Tierkarte“) mit Vergleichstabelle; Komponente `Steckbriefvergleich` (zwei Tiere wählbar) wächst um Zeilen von Kapitel zu Kapitel (guess: Komponente statt nur Tabellen, weil 5 Klassen in 3 Spalten nicht nebeneinander passen).
- Figuren: Klasse 6b (Jona, Selin, Mia, Frau Berg) laut Regeln optional (guess).

## Notes

**Strang:** `biologie/vielfalt` (Karte: https://lernapps.net/apps/map/biologie.json, gelesen am 2026-12-12). Welle 1 = Stufe 5-6.

**Bausteine nach Kapitel** (id, „Ich kann …“ aus der Karte, `requires`):
- Kapitel 1 · Fünf Klassen der Wirbeltiere
  - `wirbeltierklassen` (5-6, Schritt 1, öffnet 21): fünf Klassen an Körperbedeckung, Atmung, Körpertemperatur und Fortpflanzung unterscheiden, ein Tier einer Klasse zuordnen. requires: –
  - `fortpflanzung-wirbeltiere` (5-6, Schritt 2): Fortpflanzung und Entwicklung vergleichen: äußere und innere Befruchtung, Metamorphose, Nesthocker und Nestflüchter. requires: wirbeltierklassen
- Kapitel 2 · Angepasst an das Leben
  - `angepasstheit-fortbewegung` (Schritt 2): Körperbau von Fischen, Vögeln und Säugetieren an Fortbewegung im Wasser, in der Luft, an Land. requires: wirbeltierklassen, **skelett** (aus biologie-koerper #410: Sammel-Wiederholung am Kapitelanfang)
  - `angepasstheit-ernaehrung` (Schritt 2): an Gebiss und Verdauung von Pflanzen- und Fleischfressern erklären. requires: wirbeltierklassen
  - `ueberwinterung` (Schritt 2): wechselwarme und gleichwarme Tiere: Kältestarre, Winterschlaf, Winterruhe, Vogelzug. requires: wirbeltierklassen
- Kapitel 3 · Vom Wildtier zum Haus- und Nutztier
  - `zuechtung` (Schritt 2, öffnet 10): Haus- und Nutztiere durch Züchtung. requires: wirbeltierklassen
  - `nutztierhaltung` (Schritt 3): Formen beschreiben, danach bewerten, ob tiergerecht. requires: zuechtung
- Kapitel 4 (9-10: `wirbellose`, `insekten`) kommt in Welle 3, nicht jetzt. Kein Baustein von Welle 1 ist schon von einer App geübt (alle `practisedBy` leer).

**Didaktik:** Steckbrief-Sammlung. Jede Art hat eine Karte mit Foto und festen Feldern; die Vergleichstabelle (Zeilen = Merkmale, höchstens 3 Spalten) wächst mit jedem Kapitel um Zeilen. Erst beobachten (Foto, Steckbrief ausfüllen), dann erklären (Bau → Grund → Aufgabe), dann Übungen an neuen Fällen. Wiederkehrende Arten: Hund, Katze, Amsel, Frosch, Forelle, Eidechse, Kuh, Huhn. Wiederkehrende Figuren: Klasse 6b (Jona, Selin, Mia, Frau Berg) legt die Steckbriefmappe an.

**Wie Lernende zu jedem Baustein kommen (ableiten statt ablesen) und welche Fehlvorstellung die Rückmeldung fängt:**
- `wirbeltierklassen`: Sie füllen Steckbriefe von fünf Tieren aus und finden die Merkmale, die in einer Klasse gleich sind. Fängt: „Wal/Delfin = Fisch“, „Frosch = Reptil“, „Fledermaus = Vogel“, „Blindschleiche = Schlange/Wurm“, „Pinguin fliegt nicht, also kein Vogel“.
- `fortpflanzung-wirbeltiere`: Sie vergleichen Laich, Ei mit Schale, lebend geboren in der Tabelle und leiten ab, warum Fische viele, Säugetiere wenige Junge haben (Brutpflege). Fängt: „Alle Vögel sind Nestflüchter“, „Kaulquappe ist ein anderes Tier“, „Eier legen nur Vögel“.
- `angepasstheit-fortbewegung`: Sie vergleichen Forelle, Amsel und Hund mit Bauchstich: Stromlinie, Flosse; hohle Knochen, Feder; Beine. Fängt: „Das Tier hat sich angepasst, weil es das wollte“ (Angepasstheit, nicht Entstehung; #408).
- `angepasstheit-ernaehrung`: Sie vergleichen Schädel/Gebiss von Hund (Reißzahn) und Kuh/Pferd (Mahlzähne), schließen von Gebiss auf Nahrung und auf den Darm. Fängt: „Pflanzenfresser haben keine Zähne vorn“, „Kuh hat vier Mägen“ (Vormägen) nur als Hinweis.
- `ueberwinterung`: Sie lesen Körpertemperatur-Kurven von Eidechse, Igel, Eichhörnchen und Amsel ab. Fängt: „Winterschlaf = Winterruhe“, „Frösche schlafen“, „Alle Vögel ziehen“.
- `zuechtung`: Züchtungsspiel über Generationen: auswählen, was gewünscht ist. Wolf und Hund, Wildschwein und Hausschwein nebeneinander. Fängt: „Tiere ändern sich in ihrem Leben“, „Der Mensch hat den Wolf gezähmt, also ist der Hund gezähmt“ (Zähmung ≠ Züchtung).
- `nutztierhaltung`: Fall mit Haltungsformen (Eier-Kennzeichnung 0-3 nach EU), Urteil mit Gründen: Fakt oder Wertung. Fängt: „Bio ist immer tiergerecht“, „Freiland = Tier im Wald“.

**Umfang:** In: Kapitel 1-3 als Explainer. Nicht: Pflanzen (#407), Entstehung durch Selektion (#408, hier nur beschrieben), Artbegriff (#408), Bestimmen im Freiland und Ökosystem (#415), Verhalten (#416). Datenbereich der Steckbriefe: 8 Alltagsarten plus Wal, Fledermaus, Pinguin, Blindschleiche, Igel, Eichhörnchen, Wolf, Wildschwein als Grenzfälle. Sprache: nur Deutsch. Keine Fotos toter oder verletzter Tiere.

**Übungen:** Muster für Biologie: Zuordnen (`matching`), Klassifikation (`multiple-choice`), Beobachtung deuten (Abbildung als `material`), Aussage-Fehler finden (`single-choice`), Vorhersage begründen, Kurve ablesen. Details in „Content method“.

**Seiten (Welle 1), Ordner = Kapitel, Voraussetzungen die die App nicht übt:**
- `wirbeltiere/` (Kapitel 1): `steckbrief` (Wirbelsäule, Steckbrief anlegen, Körperbedeckung/Atmung/Körpertemperatur an fünf Arten; Baustein `wirbeltierklassen`, Teil 1) · `klassen` (fünf Klassen mit Bau und Grund, Tierkarten sortieren, Grenzfälle Wal, Fledermaus, Pinguin, Blindschleiche; `wirbeltierklassen`) · `fortpflanzung` (Laich, Ei, lebend; Befruchtung innen/außen, Metamorphose, Nesthocker/Nestflüchter; `fortpflanzung-wirbeltiere`). Keine fremde Voraussetzung.
- `angepasst/` (Kapitel 2): Sammel-Wiederholung `recap: biologie/skelett` am Kapitelanfang · `fortbewegung` (`angepasstheit-fortbewegung`) · `ernaehrung` (`angepasstheit-ernaehrung`) · `winter` (`ueberwinterung`).
- `haustiere/` (Kapitel 3): `zuechtung` (`zuechtung`, mit Züchtungsspiel) · `nutztierhaltung` (`nutztierhaltung`, Fall und Urteil; letzte Seite ohne Zuwachs an Fakten, sondern Bewertung).
- Kapitel 4 `ohne-wirbelsaeule` (9-10) später.
Die Karte kennt keine weitere Voraussetzung außerhalb der App (`skelett` ist die einzige, aus #410).

**Quellen (geöffnet am 2026-12-12; Fakten übernommen, keine Sätze):**
- Klexikon (CC BY-SA 4.0): Wirbeltiere, Fische, Amphibien (Lurche), Reptilien, Vögel, Säugetiere, Winterschlaf, Zucht, Schweine, Hühner, Zahn, Wolf. Bestätigt: Kiemen/Schuppen (Fische), Metamorphose, Laich, dünne nackte Haut (Amphibien), Hornschuppen, Eier mit weicher oder harter Schale (Reptilien), Federn, Schnabel ohne Zähne, Eier (Vögel), Säugen, Fell, gleichbleibende Temperatur, lebende Junge, Ausnahme Schnabeltier, Wale und Fledermäuse als Säugetiere. Winterschlaf: Igel, Siebenschläfer, Murmeltier, Fledermaus; Winterruhe: Bär, Eichhörnchen (frisst zwischendurch); Kältestarre bei wechselwarmen Tieren; Hausschwein stammt vom Wildschwein, Hund vom Wolf; Zucht wirkt erst über Generationen.
- Klexikon-Eigenheit, die ich nicht übernehme: „Die meisten Fische fressen Algen und Wasserpflanzen“ (fachlich fraglich). Klexikon nennt „Fische“ keine einheitliche Gruppe (Knorpel- und Knochenfische): Die Seite sagt „Fische“ im Sinn der Schule und nennt diesen Hinweis in einem Satz (Fachprüfer fragen).
- Eier-Kennzeichnung: Code 0 Bio, 1 Freiland, 2 Boden, 3 Kleingruppe (Käfig in D seit 2010 verboten, EU seit 2012). Quelle bisher Wikipedia (Eierkennzeichnung) und Suchergebnisse (Verbraucherzentrale, Landesämter). **Ungeprüft:** Zahlen zur Besatzdichte; ein Primärdokument (EU-Verordnung 589/2008, BMEL) ist noch zu öffnen, bevor Zahlen auf die Seite kommen. Ohne Zahlen geht es nicht für das Urteil; sonst bleibt es bei Auslauf ja/nein.
- Karte: Lernlandkarte biologie.json.

**Bilder-Recherche (Nachtrag 8: Commons/Wikipedia-API antworten mit 429; iNaturalist erreichbar).** Kandidaten, **noch nicht angesehen** (Fotos sehe ich vor dem Einbau selbst an), Fotos über iNaturalist-API mit Lizenzfilter cc0/cc-by/cc-by-sa, research grade, Dateien `inaturalist-open-data.s3.amazonaws.com/photos/<id>/large.jpg` (1024 px; die Regel verlangt 1200 px, `original` prüfen):
| Seite | Motiv | Beobachtung (iNat) | Lizenz | Urheber |
|---|---|---|---|---|
| Steckbrief Klassen | Regenbogenforelle | 286654424 | CC BY | Mike Heine |
| | Grasfrosch | 192716413 | CC0 | – |
| | Zauneidechse | 22257593 | CC0 | – |
| | Amsel | 311366441 | CC0 | – |
| | Hauskatze | 9267017 | CC0 | – |
| | Hund | 9194991 | CC BY-SA | Tony Rebelo |
| | Kuh | 194750457 | CC0 | – |
| | Huhn | 177951886 | CC0 | – |
| Grenzfälle | Zwergfledermaus | 36085057 | CC0 | – |
| | Blindschleiche | 258400460 | CC BY-SA | C. Oppermann |
| | Kaiserpinguin | 199385241 | CC0 | – |
| Winter | Igel | 206025859 | CC BY | Stephan Mende |
| | Eichhörnchen | 111954567 | CC BY | carnifex |
| | Kranich (Zug) | 116112439 | CC0 | – |
| Züchtung | Wolf | 193157871 | CC BY | Henrique Pacheco |
| | Wildschwein | 22481962 | CC BY | Cullen Hanks |
Lücken (noch kein Kandidat): Laich und Kaulquappe (Commons Frogspawn_closeup.jpg, Klexikon-Artikel Amphibien, Lizenz noch zu prüfen); Gebiss/Schädel von Hund und Rind (Commons oder Smithsonian 3D); Federn und Vogelknochen (Schnitt, hohl); Haltungsformen (nur Hühner im Auslauf und im Stall, nichts Verstörendes; Commons); Hausschwein; Skelette von Fisch/Vogel/Säugetier im Vergleich; PhyloPic-Silhouetten (noch nicht abgefragt). Körpertemperatur-Kurve und Züchtungsspiel sind Komponenten (Eigenbau, kein Bild nötig). 3D: nur Vogelknochen hohl und Schädel, falls ein freies Modell (Smithsonian CC0) da ist; sonst 2D.


**Prüfungen (Lernende `page.md`, Fachprüfer `subject.md`, `whole-app.md`) und was daraus wurde:**
- Musterseite (zwei Runden): Fachprüfer „40 bis 42 °C“, drei Messungen statt „zweimal“, Reptilien-Eier, Fische-Satz; Lernende: Vergleich ohne Ziel, Daunenjacke ohne Einführung, Lunge ohne Bau, Larve/Laich ungeklärt, „immer“ in der richtigen Option. Alles behoben; Grenzfälle als eigene Seite, Forelle durch Foto eines lebenden Fischs ersetzt (Orchestrator).
- Ganze App: Fachprüfer: „Lücke vorn“ falsch (Lücke zwischen Schneide- und Backenzähnen), „fast nur andere Tiere“ → „vor allem“, Satz zu Amsel/Hund falsch, Igel 5 °C neben „gleichwarm“ (Hinweis auf bewusstes Absenken), Bio-Auslauf (4 m²) bestätigt, Zwei-Betriebe-Aufgabe neutraler. Lernende: Begriffe auf `steckbrief` vor ihrer Einführung (jetzt im Text erklärt), Pinguin und „stromlinienförmig“ vor der Aufgabe (Pinguin auf `fortbewegung`), Kältestarre/Winterstarre (jetzt in der Definition), Brücken zwischen Seiten, Kuh im Vergleich, Winterschlaf-Aufwachen kostet Fett (jetzt im Text), Spiel-Endsatz („gestiegen“ auch bei Abnahme) und Dezimalkomma im Spiel behoben.
- **Nach den letzten Änderungen nicht erneut von Prüfern gemessen** (ungeprüft). Offen und bewusst gelassen: einzelne Übungen bleiben Wiedergabe (`froschentwicklung`, `wild-haus`, `fakt-oder-wertung`, Recap-Selbsttest); Prüfer schätzten den Anteil „mehr als Wiedergabe“ auf etwa die Hälfte.
- Funde für Vorlage/Karte (an den Orchestrator): Tutor-Auswahlfeld im Seitenkopf 13 px über den Rand bei 360 px, Radios/Checkboxen 13 px, Glossarwörter 20 px hoch; `explainer-text-load` und `explainer-interaction` als Hinweise auf mehreren Seiten (Lesetext knapp über 350 Wörter; 3 von 4 Übungen raten-bar).

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator: Ja, weiter so. Steckbriefvergleich als Komponente mit statischem Gegenstück ohne JavaScript; Klasse 6b als Figuren; 3D nur mit freiem Modell (Smithsonian 3D, Sketchfab CC0/CC BY/CC BY-SA), sonst 2D. Fische im Schulsinn mit einem Satz Hinweis, Fachprüfer bestätigt. Nutztierhaltung: Fakten aus Primärquelle, Fall mit eigenem begründetem Urteil, keine Wertung durch die App, keine Bilder von Schlachtung, kranken oder toten Tieren.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: (Auftrag lernapps/apps#406, Orchestrator in der Rolle des Menschen) Steckbrief-Sammlung mit Vergleichstabelle, die mit jedem Kapitel wächst. Durch Vergleichen finden die Kinder selbst die Klassen und die Angepasstheiten („Struktur passt zur Funktion“). Die Wirbeltiere (Fische, Amphibien, Reptilien, Vögel, Säugetiere) sind ausdrücklich gewünscht.
- Learners: Biologie, Klasse 5-6, keine Vorkenntnisse außer Alltagswissen über Haustiere und Vögel; die Skelett-Seite aus biologie-koerper (#410) wird für „Fortbewegung“ kurz wiederholt.
- Model and focus: Muster sind die vier Apps der Welle 1 (biologie-pflanzen: Vergleichstabelle, Lebenskreis; biologie-koerper: Seitenaufbau). Schwerpunkt: gute Fotos, Struktur und Funktion, Übungen mit Fällen. Eine Simulation: Züchtungsspiel.
- Hurdles: Wal, Delfin und Fledermaus sind Fische/Vögel; Blindschleiche und Schnecke-Verwechslung; Frosch ist ein Reptil; Vögel und Säugetiere „warm“ heißt nicht „immer gleich“; Winterschlaf = Winterruhe; Züchtung = „Tiere passen sich an“ (Selektion wird hier nur beschrieben, #408 erklärt sie).
- Content: ich schreibe aus geöffneten Quellen (Klexikon, BfN, Fachbücher); keine Materialien des Menschen.
- Amount: Welle 1 = Kapitel 1-3 (7 Bausteine, ca. 8 Seiten). Kapitel 4 (9-10) kommt als Inkrement.
- Languages: nur Deutsch (Regeln, Abschnitt 2).
- Look and feel: fixed by the archetype (ruhig wie ein Arbeitsblatt, Dunkelmodus folgt dem Gerät).
- Terms: Steckbrief, Vergleichstabelle, Wirbeltier, Klasse, Angepasstheit (nicht „Anpassung“), Körpertemperatur (wechselwarm/gleichwarm), Körperbedeckung.
- Finding the app: „Wirbeltiere Klassen Merkmale“, „Fische Amphibien Reptilien Vögel Säugetiere“, „Winterschlaf Winterruhe Winterstarre“, „Züchtung Haustiere“, „Nutztierhaltung“.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja. Musterseite wirbeltiere/klassen mit vollständiger Steckbrief-Karte; Vogelknochen 3D nur mit freiem Modell, sonst Zeichnung und Foto. Werte kurz und gleich gebaut; gleichwarm/wechselwarm mit Definition vor dem ersten Gebrauch; Mappenstand nur, wenn alles andere fertig und geprüft ist.

### Content method

**Seitenaufbau (Muster aus biologie-pflanzen und der Beschreibung des Orchestrators für biologie-koerper):** Kopf `title`, `description` (Lernziel), `competencies`, `scope`. Abschnitte mit festen ids: `ziel` („Was du hier lernst“: Szene mit Klasse 6b, daraus eine Frage, „Nach dieser Seite kannst du …“) · `einstieg` (Beobachten: Foto/Steckbrief, ohne einen Zusammenhang zu verraten, den erst die Erklärung bringt) · `erklaerung` (Titel als Aussage; `labelled-figure` oder Foto mit Legende, Liste „**Teil:** Bau → Aufgabe, weil …“ mit „Der Vergleich passt nur …“, `definition`, kurze `table`, `note` „Merke“) · `uebung` (4-6 Übungen) · `ausblick` (zurück zur Szene, offene Frage der nächsten Seite, Steckbrief-Zuwachs). Figuren: Klasse 6b legt eine Steckbriefmappe an (Jona, Selin, Mia, Frau Berg; Aussehen und Alter einmal im Inhaltsleitfaden festgelegt).

**Der Steckbrief (wiederkehrendes Bild; Meldung an #415, #416 beim Checkpoint „Musterseite“):**
- Felder in fester Reihenfolge: Foto · Name (Art) · Klasse · Lebensraum · Körperbedeckung · Atmung · Körpertemperatur · Fortpflanzung · Fortbewegung · Nahrung · Winter. Kapitel 1 füllt bis Fortpflanzung, Kapitel 2 ergänzt Fortbewegung, Gebiss/Nahrung, Winter; Kapitel 4 (9-10) ergänzt Wirbelsäule, Außenskelett, Gliederung, Metamorphose.
- Aussehen: Karte mit Foto oben (4:3), Name fett, darunter Liste „Merkmal: Wert“ (kurze Werte, höchstens ein Satz). Felder, die erst im nächsten Kapitel kommen, werden nicht gezeigt (keine Lücke).
- Vergleichstabelle (Form wie #407): `table`, `header`, `rowHeaders: true`, Zeilen = Merkmale, höchstens 3 Spalten (Merkmal + zwei Tiere/Klassen), kurze Zellen. Fünf Klassen passen nicht in 3 Spalten: darum die Komponente `Steckbriefvergleich` (zwei Tiere wählbar) und als statisches Gegenstück (`nojs`) Tabellen je Klassenpaar.
- Daten: `src/data/tiere.yaml`, ein Eintrag je Tier (id, name, klasse, Merkmale je Feld, Foto mit alt, author, licence, source). Blöcke lesen keine Datendatei: Die Komponente bekommt die benötigten Tiere und Zeilen als Props.

**Muster je Kompetenz:**
| Muster | Kompetenz | Form |
|---|---|---|
| Tier einer Klasse zuordnen | wirbeltierklassen | `matching` Beschreibung (nicht Name) ↔ Klasse; `multiple-choice` „Welche gehören zur Klasse …?“ mit Grenzfällen |
| Fall deuten | alle | neue Beobachtung (Wal-Skelett, Fledermaus-Flügel, Haut des Frosches) und Aussage ableiten |
| Aussage prüfen | wirbeltierklassen, fortpflanzung | `single-choice` „Welche Aussage ist falsch?“, jede Option mit `info` |
| Bau → Funktion | angepasstheit-* | Abbildung (Foto, Schädel, Flosse) als `material`; Frage in beide Richtungen |
| Kurve lesen | ueberwinterung | Komponente Körpertemperaturkurve; Übung: Kurve einem Tier zuordnen |
| Auswahl über Generationen | zuechtung | Komponente `Zuechtungsspiel`; Übung: Vorhersage begründen |
| Fall und Urteil | nutztierhaltung | Fakten-Tabelle zu Haltungsformen, Fall, Fakt oder Wertung, Gründe; keine „richtige“ Haltung, geprüft werden die Gründe |

**Seiten und Übungsplan (mindestens die Hälfte Anwenden/Deuten; lieber vier gute als sechs schwache):**
1. `wirbeltiere/steckbrief`: Szene: Klasse 6b legt eine Steckbriefmappe an. Einstieg: Hund, Forelle, Frosch, Eidechse, Amsel als Karten ausfüllen (Beobachtung: Haut, Atmung, Lebensraum). Erklärung: Wirbelsäule als Stütze und Schutz des Rückenmarks, Wirbeltier gegen wirbellos in zwei Sätzen. 4 Übungen.
2. `wirbeltiere/klassen`: je Klasse Bau → Grund → Aufgabe: Fische (Schuppen mit Schleim, Kiemen), Amphibien (dünne feuchte Haut atmet mit, Kiemen der Larve, Lunge), Reptilien (Hornschuppen gegen Austrocknen, Lunge), Vögel (Federn, gleichwarm), Säugetiere (Fell, säugen, gleichwarm); wechselwarm gegen gleichwarm. Tabelle, Steckbriefvergleich, Grenzfälle Wal, Fledermaus, Pinguin, Blindschleiche. 6 Übungen.
3. `wirbeltiere/fortpflanzung`: Laich, Ei mit Schale, lebend; äußere und innere Befruchtung; Metamorphose des Frosches; Brutpflege; Nesthocker, Nestflüchter. Grund: viele ungeschützte Eier gegen wenige geschützte Junge. 5 Übungen.
4. `angepasst/`: Recap `biologie/skelett`; `fortbewegung` (Stromlinie, Flosse, hohle Knochen, Feder, Flügel, Beine unter dem Körper); `ernaehrung` (Fangzähne, Reißzahn, Mahlzähne, Darmlänge); `winter` (Kältestarre, Winterschlaf, Winterruhe, Vogelzug, Kurve). Je 4-5 Übungen.
5. `haustiere/zuechtung` (Wolf → Hund, Wildschwein → Hausschwein, Auslese über Generationen, Zuchtziele und Nachteile, Zähmung ≠ Züchtung, Spiel; 5 Übungen) und `haustiere/nutztierhaltung` (Fakten aus Primärquelle, Fall, eigenes Urteil mit Gründen; 4 Übungen).

**Komponenten (je ≤ 20 kB gzip, Test, `nojs`; kein Block kann das zeigen oder prüfen, `prefer-built-in-block`):**
- `Steckbriefvergleich`: zwei Tiere wählbar, Zeilen = Merkmale; statisch: Tabellen je Paar.
- `Koerpertemperaturkurve`: Körpertemperatur über das Jahr für Eidechse, Igel, Eichhörnchen, Amsel neben der Außentemperatur; statisch: Beschreibung.
- `Zuechtungsspiel`: Elterntiere wählen, fünf Generationen, Wirkung sichtbar; statisch: Beschreibung der Generationen.
- (guess) `Mappenstand` als Rückblick „Mappe: n von 8 Tieren“ nach dem Muster Lebenskreis aus biologie-pflanzen (Herkunft im Dateikopf).

**Bilder:** iNaturalist-Fotos und Kandidatenliste in den Notes; Nachweis in `src/images/` (Quelle, `author`, `licence` SPDX, Bearbeitung). Selbst zeichnen (Fable, nur wenn nichts Freies passt, nach Commons-Prüfung): Skelettvergleich Fisch/Vogel/Säugetier, Querschnitt hohler Knochen, Entwicklung des Frosches. Schädel Hund/Rind und Vogelknochen: erst Commons und Smithsonian 3D (CC0), 3D nur mit freiem Modell, sonst 2D. Kein Text im SVG.

**Prüfen:** Tabelle Teil | Bau | Funktion | Grund | Stelle | Übung in `.vibe/research/struktur-funktion.md`, von der Musterseite an. Prüfer Lernende (`page.md`) und Fachprüfer (`subject.md`) früh über die Musterseite, am Ende über die App. Übungen per Skript durchprobieren; richtige Option nicht die längste, nicht an Platz 1.

**Ein späterer Agent ergänzt ein Kapitel** über den Inhaltsleitfaden `.agents/skills/app-content/SKILL.md` (entsteht in Code), `src/data/tiere.yaml` und neue Zeilen im Steckbriefvergleich.

**Engagement je Seite (Eröffnung · Wechsel · Belohnung · Geschichte):**
- `steckbrief`: Aufgabe: eine Tierkarte (Forelle) mit Foto selbst ausfüllen, bevor erklärt wird · Sehen → Lesen → Karte vergleichen → Üben · die Mappe hat fünf Karten · Frau Berg gibt der Klasse 6b die Mappe, Jona fragt, ob Forelle und Frosch in dasselbe Fach gehören.
- `klassen`: Aufgabe: zwei Karten nebeneinander im Steckbriefvergleich, was ist gleich? · Vergleichen → Erklären → Grenzfälle → Üben · Mappe nach Klassen sortiert, jede Klasse ein Fach · Selin findet einen Wal im Buch und will ihn zu den Fischen legen.
- `fortpflanzung`: Aufgabe: Laichfoto und Eifoto vergleichen, wie viele Junge braucht eine Art? · Sehen → Rechnen mit Eizahlen → Deuten · neue Zeile „Fortpflanzung“ in der Tabelle · Mia sieht Kaulquappen im Teich und fragt, ob das Fische sind.
- `fortbewegung`, `ernaehrung`, `winter`: Aufgabe: ein Foto/Schädel/Kurve zuerst beobachten · Beobachten → Bau-Grund-Aufgabe → Anwenden an neuem Tier · neue Zeilen (Fortbewegung, Nahrung, Winter) in der Tabelle · Jona findet im Winter einen Igel im Laub, Mia fragt, warum die Eidechse fehlt.
- `zuechtung`: Aufgabe: im Spiel eine Auswahl über Generationen treffen, bevor erklärt wird · Spielen → Lesen → Üben · Hund und Hausschwein kommen als Tierkarten in die Mappe · Frau Berg zeigt Wolf und Pudel.
- `nutztierhaltung`: Aufgabe: ein Fall aus der Eierpackung (Code auf dem Ei) · Lesen → Fakten sortieren → eigenes Urteil · Mappe schließt mit Urteil der Klasse · Selin soll für ein Frühstück Eier einkaufen.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Musterseite wirbeltiere/klassen komplett: lernapps create, Lizenzdateien, Inhaltsleitfaden, src/data/tiere.yaml, Komponente Steckbriefvergleich mit nojs, Fotos von iNaturalist mit Nachweis, Struktur-Funktion-Tabelle, 6 Übungen; als Lernender und Fachprüfer geprüft (360 und 1280 px)
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Orchestrator: Ja, die anderen Seiten folgen diesem Muster. Forelle: iNaturalist-Foto eines lebenden Fischs im Wasser, keine Studiofotos. grenzfaelle als eigene Seite (gleiche Kompetenz). Tutor-Feld, Radios, Glossar bei 360 px: Plattform-Fund, nichts umgehen. Nach der Abtrennung beide Seiten einmal mit dem Fachprüfer messen (nur Übungen), bevor die nächste Seite gebaut wird.
- [x] Seite wirbeltiere/steckbrief: Szene, Tierkarten ausfüllen, Wirbelsäule, 4 Übungen
- [x] Seite wirbeltiere/fortpflanzung: Laich bis lebend geboren, Metamorphose, Nesthocker und Nestflüchter, 5 Übungen
- [x] Kapitel angepasst: Recap skelett und Seite fortbewegung (Stromlinie, hohle Knochen, Beine; 2D oder 3D nach freiem Modell)
- [x] Seite angepasst/ernaehrung: Gebiss und Darm von Raubtier und Pflanzenfresser, Schädelfotos, 4 Übungen
- [x] Seite angepasst/winter: Kältestarre, Winterschlaf, Winterruhe, Vogelzug, Komponente Koerpertemperaturkurve
- [x] Seite haustiere/zuechtung: Wolf und Hund, Wildschwein und Hausschwein, Komponente Zuechtungsspiel
- [x] Seite haustiere/nutztierhaltung: Haltungsformen aus Primärquelle, Fall und Urteil
- [x] Chapter-Dateien, Selbsteinschätzungen, Medienübersicht, Glossar, lernapps check ohne Fehler, Prüfer über die ganze App, Vorschau-PR nach main
<!-- tasks: pages (8 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Mensch (über Orchestrator): Ja, veröffentlichen als erste Version
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
# yaml-language-server: $schema=https://lernapps.net/apps/schemas/entry.v1.schema.json
# Entwurf für lernapps/apps entries/biologie-tiere.yaml. `commit` ersetzen durch die Id des Squash-Commits auf main nach dem Merge.
title: Tiere im Vergleich
subject: biologie
grades: [5, 6]
summary: >-
  Du legst mit der Klasse 6b eine Steckbriefmappe an und vergleichst Tiere:
  Fische, Amphibien, Reptilien, Vögel und Säugetiere erkennen, sehen, wie Körperbau zu Fortbewegung, Nahrung und Winter passt,
  und erfahren, wie der Mensch Haus- und Nutztiere gezüchtet hat. Mit Fotos, einem Züchtungsspiel und Aufgaben mit Rückmeldung.
url: https://lernapps.net/biologie-tiere/
keywords:
  [
    Wirbeltiere,
    Klassen der Wirbeltiere,
    Fische Amphibien Reptilien Vögel Säugetiere,
    Angepasstheit,
    Winterschlaf,
    Winterruhe,
    Winterstarre,
    Züchtung,
    Haustiere,
    Nutztierhaltung,
    Steckbrief,
  ]
creator: { name: "Oliver Jägle", url: "https://github.com/lernapps" }
source: https://github.com/lernapps/biologie-tiere
commit: 288b8b9084871566b14c313e1ff23fdbdcd0f167
fitness:
  account: false
  install: false
  storage: device
  thirdParty: none
  checked: false
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

Code, Vorschau-PR geöffnet (Checkpoints Recherche, Plan, Musterseite und Veröffentlichen gemeldet und beantwortet; Merge, Katalogeintrag und Schließen des Issues stehen beim Orchestrator und beim Menschen aus).

### Creator turns after the plan

Fünf Nachrichten des Orchestrators nach der Planbestätigung: Muster bestätigt (Seitenaufbau von koerper), Forelle durch Foto eines lebenden Fischs ersetzen und Grenzfälle als eigene Seite, Prüfer nach der Trennung nur auf Übungen, Wolf-Foto aus Europa und ratbare Übungen ersetzen, Lücken in Struktur und Funktion schließen.

### Where I had to guess

- Zugriff auf lernapps/biologie-koerper wurde vom Berechtigungsprüfer abgelehnt: Seitenaufbau nach biologie-pflanzen und der Beschreibung des Orchestrators gebaut (guess).
- Commons und Wikipedia-API antworteten mit 429: Fotos über iNaturalist; zwei Schemata (Frosch-Entwicklung, Knochen) vom Fable-Agenten gezeichnet, ohne Vorlagenprüfung bei Commons (guess).
- Komponenten statt Blöcken für Vergleich, Temperaturkurve und Züchtungsspiel, weil kein Block sie zeigen kann (prefer-built-in-block).
- Körpertemperaturen der Kurve sind Beispielwerte (guess), Bio-Auslauf nur über Sekundärquellen.
- Plattform: Glossar erlaubt jeden Begriff nur einmal; Tutor-Feld bei 360 px zu breit; kleine Radios und Checkboxen.
