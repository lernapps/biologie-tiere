---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: plan
prePushFailures: 0
failedChecks: {}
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

- [ ] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [ ] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [ ] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [ ] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [ ] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [ ] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [ ] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.

### Content method

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [ ] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [ ] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [ ] Load skill `lernapps-explainer`.
- [ ] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [ ] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
<!-- tasks: pattern: the one page or screen that is the pattern for the others -->
- [ ] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [ ] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [ ] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
<!-- tasks: pages: the other pages or screens, after the pattern -->
- [ ] Update the content guide so that it describes the app as built (`app-content-matches`).
- [ ] Run `npx --no -- lernapps check` until it passes.
- [ ] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [ ] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [ ] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [ ] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [ ] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [ ] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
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
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
