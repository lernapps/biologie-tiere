// Logic of the Koerpertemperaturkurve: the body temperature of an animal through the year next to the outside
// temperature, as points in an SVG of 360 by 200 units. Pure, without the DOM, so that a test can run it.

/** The drawing area of the chart in the viewBox: left, right, top and bottom edge. */
export const FLAECHE = { links: 34, rechts: 350, oben: 14, unten: 168 };

/** The scale of the temperature axis in °C: the lowest and highest value that the axis shows. */
export const SKALA = { min: 0, max: 45, schritt: 15 };

/** The x position of month index 0 to count − 1, spread evenly over the drawing area. */
export function xVon(index: number, anzahl: number): number {
  if (anzahl <= 1) return FLAECHE.links;
  return Math.round((FLAECHE.links + ((FLAECHE.rechts - FLAECHE.links) * index) / (anzahl - 1)) * 100) / 100;
}

/** The y position of a temperature, cut to the scale. */
export function yVon(wert: number): number {
  const w = Math.min(Math.max(wert, SKALA.min), SKALA.max);
  const anteil = (w - SKALA.min) / (SKALA.max - SKALA.min);
  return Math.round((FLAECHE.unten - (FLAECHE.unten - FLAECHE.oben) * anteil) * 100) / 100;
}

/** The points of a line as the text for an SVG polyline. */
export function linie(werte: number[]): string {
  return werte.map((w, i) => `${xVon(i, werte.length)},${yVon(w)}`).join(" ");
}

/** The ticks of the y axis: value and position. */
export function marken(): { wert: number; y: number }[] {
  const liste: { wert: number; y: number }[] = [];
  for (let w = SKALA.min; w <= SKALA.max; w += SKALA.schritt) liste.push({ wert: w, y: yVon(w) });
  return liste;
}

/** The text for readers without the chart: one line per month with the animal's and the outside value. */
export function beschreibung(
  monate: string[],
  tier: number[],
  aussen: number[],
  name: string,
  einheit: string,
): string {
  return monate
    .map((monat, i) => `${monat}: ${name} ${tier[i] ?? "?"} ${einheit}, Luft ${aussen[i] ?? "?"} ${einheit}`)
    .join("\n");
}

/** The largest difference between the animal's and the outside temperature, as a number. */
export function groessterAbstand(tier: number[], aussen: number[]): number {
  let max = 0;
  tier.forEach((t, i) => {
    const a = aussen[i];
    if (a !== undefined) max = Math.max(max, Math.abs(t - a));
  });
  return max;
}
