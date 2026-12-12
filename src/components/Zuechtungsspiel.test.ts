import { expect, test } from "vite-plus/test";
import { WERT_MAX, WERT_MIN, begrenzt, beschreibung, mittel, naechsteGeneration } from "./Zuechtungsspiel.ts";

test("the mean is rounded to one decimal place", () => {
  expect(mittel([2, 3, 3, 4])).toBe(3);
  expect(mittel([1, 2])).toBe(1.5);
  expect(mittel([])).toBe(0);
});

test("a value is cut to the range", () => {
  expect(begrenzt(0)).toBe(WERT_MIN);
  expect(begrenzt(12)).toBe(WERT_MAX);
  expect(begrenzt(4.4)).toBe(4);
});

test("the young are as many as asked, stay in the range and stay near their parents", () => {
  const jungen = naechsteGeneration([8, 9], 1, 8);
  expect(jungen).toHaveLength(8);
  for (const j of jungen) {
    expect(j).toBeGreaterThanOrEqual(WERT_MIN);
    expect(j).toBeLessThanOrEqual(WERT_MAX);
    expect(Math.abs(j - 8.5)).toBeLessThanOrEqual(1.5);
  }
});

test("the same choice gives the same herd, and another generation gives another variation", () => {
  expect(naechsteGeneration([5, 6], 2, 8)).toEqual(naechsteGeneration([5, 6], 2, 8));
  expect(naechsteGeneration([5, 6], 2, 8)).not.toEqual(naechsteGeneration([5, 6], 3, 8));
});

test("choosing high parents raises the mean, choosing low parents lowers it", () => {
  const start = [2, 3, 3, 4, 2, 3, 4, 3];
  const hoch = naechsteGeneration([4, 4], 1, start.length);
  const tief = naechsteGeneration([2, 2], 1, start.length);
  expect(mittel(hoch)).toBeGreaterThan(mittel(start));
  expect(mittel(tief)).toBeLessThan(mittel(start));
});

test("with the best parents every time, the mean rises over the generations", () => {
  const zeilen = beschreibung([2, 3, 3, 4, 2, 3, 4, 3], 5, "Generation").split("\n");
  expect(zeilen).toHaveLength(6);
  const werte = zeilen.map((z) => Number(z.split(": ")[1]));
  expect(werte[5]).toBeGreaterThan(werte[0] ?? 0);
});
