import { expect, test } from "vite-plus/test";
import { FLAECHE, beschreibung, groessterAbstand, linie, marken, xVon, yVon } from "./Koerpertemperaturkurve.ts";

test("the months are spread evenly from the left to the right edge", () => {
  expect(xVon(0, 12)).toBe(FLAECHE.links);
  expect(xVon(11, 12)).toBe(FLAECHE.rechts);
  expect(xVon(5, 12)).toBeLessThan(xVon(6, 12));
  expect(xVon(0, 1)).toBe(FLAECHE.links);
});

test("a higher temperature is higher in the chart, and values outside the scale are cut", () => {
  expect(yVon(40)).toBeLessThan(yVon(10));
  expect(yVon(0)).toBe(FLAECHE.unten);
  expect(yVon(45)).toBe(FLAECHE.oben);
  expect(yVon(-20)).toBe(FLAECHE.unten);
  expect(yVon(99)).toBe(FLAECHE.oben);
});

test("a line has one point per value", () => {
  const punkte = linie([1, 2, 3, 4]).split(" ");
  expect(punkte).toHaveLength(4);
  expect(punkte[0]?.split(",")).toHaveLength(2);
});

test("the ticks of the axis cover the scale", () => {
  const m = marken();
  expect(m[0]?.wert).toBe(0);
  expect(m[m.length - 1]?.wert).toBe(45);
});

test("the description names every month and both values", () => {
  const text = beschreibung(["Jan", "Feb"], [5, 6], [1, 2], "Igel", "°C");
  expect(text.split("\n")).toHaveLength(2);
  expect(text).toContain("Jan: Igel 5 °C, Luft 1 °C");
  expect(beschreibung(["Jan"], [], [1], "Igel", "°C")).toContain("Igel ? °C");
});

test("the largest difference shows how far an animal departs from the outside temperature", () => {
  expect(groessterAbstand([4, 4, 5], [4, 4, 5])).toBe(0);
  expect(groessterAbstand([39, 39, 39], [1, 19, 35])).toBe(38);
});
