// Logic of the Steckbriefvergleich: two animals side by side, one row per feature, and which features are the same.
// Pure, without the DOM, so that a test can run it.

/** One animal of the comparison: its name and one value per feature, in the order of the features. */
export interface Tier {
  name: string;
  werte: string[];
}

/** One row of the table: a feature and the two values. */
export interface Zeile {
  merkmal: string;
  links: string;
  rechts: string;
  gleich: boolean;
}

/** The rows for two animals. A missing value shows as an empty string. */
export function zeilen(links: Tier, rechts: Tier, merkmale: string[]): Zeile[] {
  return merkmale.map((merkmal, index) => {
    const a = links.werte[index] ?? "";
    const b = rechts.werte[index] ?? "";
    return { merkmal, links: a, rechts: b, gleich: a.trim().toLowerCase() === b.trim().toLowerCase() };
  });
}

/** The features that are the same and the features that differ, as lists of names. */
export function unterschiede(
  links: Tier,
  rechts: Tier,
  merkmale: string[],
): { gleich: string[]; verschieden: string[] } {
  const liste = zeilen(links, rechts, merkmale);
  return {
    gleich: liste.filter((z) => z.gleich).map((z) => z.merkmal),
    verschieden: liste.filter((z) => !z.gleich).map((z) => z.merkmal),
  };
}

/** The text for readers without the component: a table of two animals as lines of text. */
export function beschreibung(links: Tier, rechts: Tier, merkmale: string[], gleichWort: string): string {
  return zeilen(links, rechts, merkmale)
    .map(
      (z) => `${z.merkmal}: ${links.name} ${z.links}; ${rechts.name} ${z.rechts}${z.gleich ? ` (${gleichWort})` : ""}`,
    )
    .join("\n");
}

/** The index of an animal in a list, cut to the list. Used for the start of the two selections. */
export function auswahl(index: number, anzahl: number): number {
  if (anzahl <= 0) return 0;
  return Math.min(Math.max(Math.round(index), 0), anzahl - 1);
}
