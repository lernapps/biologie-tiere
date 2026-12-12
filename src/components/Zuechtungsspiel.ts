// Logic of the Zuechtungsspiel: a small herd of animals with one feature (a value from 1 to 9). In each generation the
// player chooses two parents; their young inherit about the mean of the parents, plus a small fixed variation. After a
// few generations the mean of the herd has moved towards the choice. Pure and deterministic (no random numbers), so
// that a test and the page without JavaScript can tell what happens.

/** The smallest and the largest value of the feature. */
export const WERT_MIN = 1;
export const WERT_MAX = 9;

/** The fixed variation of the young, repeated in this order: a young animal is a little above or below its parents. */
const ABWEICHUNG = [0, 1, -1, 0, 1, 0, -1, 1, 0, -1, 0, 1];

/** The mean of the values, rounded to one decimal place. */
export function mittel(werte: number[]): number {
  if (werte.length === 0) return 0;
  return Math.round((werte.reduce((summe, w) => summe + w, 0) / werte.length) * 10) / 10;
}

/** A value cut to the range of the feature. */
export function begrenzt(wert: number): number {
  return Math.min(Math.max(Math.round(wert), WERT_MIN), WERT_MAX);
}

/**
 * The next generation: as many young as `anzahl`, each with the mean of the two parents plus a fixed variation. The
 * variation depends on the generation and the place of the young animal, so the same choice gives the same herd.
 */
export function naechsteGeneration(eltern: [number, number], generation: number, anzahl: number): number[] {
  const basis = (eltern[0] + eltern[1]) / 2;
  const jungen: number[] = [];
  for (let i = 0; i < anzahl; i++) {
    const abweichung = ABWEICHUNG[(generation * 5 + i) % ABWEICHUNG.length] ?? 0;
    jungen.push(begrenzt(basis + abweichung));
  }
  return jungen;
}

/** The text for readers without the game: the mean of each generation when the best parents are chosen every time. */
export function beschreibung(start: number[], generationen: number, wort: string): string {
  const zeilen = [`${wort} 0: ${mittel(start)}`];
  let herde = start;
  for (let g = 1; g <= generationen; g++) {
    const sortiert = [...herde].sort((a, b) => b - a);
    herde = naechsteGeneration([sortiert[0] ?? WERT_MIN, sortiert[1] ?? WERT_MIN], g, start.length);
    zeilen.push(`${wort} ${g}: ${mittel(herde)}`);
  }
  return zeilen.join("\n");
}
