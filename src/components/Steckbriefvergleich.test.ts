import { expect, test } from "vite-plus/test";
import { auswahl, beschreibung, unterschiede, zeilen } from "./Steckbriefvergleich.ts";

const merkmale = ["Körperbedeckung", "Atmung", "Körpertemperatur"];
const forelle = { name: "Forelle", werte: ["Schuppen", "Kiemen", "wechselwarm"] };
const frosch = { name: "Frosch", werte: ["nackte Haut", "Kiemen, dann Lunge", "wechselwarm"] };
const amsel = { name: "Amsel", werte: ["Federn", "Lunge", "gleichwarm"] };

test("one row per feature with both values", () => {
  const liste = zeilen(forelle, frosch, merkmale);
  expect(liste).toHaveLength(3);
  expect(liste[0]).toMatchObject({
    merkmal: "Körperbedeckung",
    links: "Schuppen",
    rechts: "nackte Haut",
    gleich: false,
  });
});

test("equal values count as the same, ignoring case and spaces", () => {
  const liste = zeilen(forelle, { name: "Eidechse", werte: ["Schuppen", "Lunge", " Wechselwarm "] }, merkmale);
  expect(liste.map((z) => z.gleich)).toEqual([true, false, true]);
});

test("the same and the different features are listed apart", () => {
  const u = unterschiede(forelle, frosch, merkmale);
  expect(u.gleich).toEqual(["Körpertemperatur"]);
  expect(u.verschieden).toEqual(["Körperbedeckung", "Atmung"]);
  expect(unterschiede(forelle, amsel, merkmale).gleich).toEqual([]);
});

test("a missing value is an empty string, and two missing values are the same", () => {
  const kurz = { name: "Kurz", werte: ["Schuppen"] };
  const z = zeilen(kurz, kurz, merkmale);
  expect(z[2]?.links).toBe("");
  expect(z[2]?.gleich).toBe(true);
});

test("the description has one line per feature and marks the same ones", () => {
  const text = beschreibung(forelle, frosch, merkmale, "gleich");
  expect(text.split("\n")).toHaveLength(3);
  expect(text).toContain("Körpertemperatur: Forelle wechselwarm; Frosch wechselwarm (gleich)");
  expect(text).not.toContain("Körperbedeckung: Forelle Schuppen; Frosch nackte Haut (gleich)");
});

test("the start index is cut to the list", () => {
  expect(auswahl(-3, 4)).toBe(0);
  expect(auswahl(9, 4)).toBe(3);
  expect(auswahl(2, 4)).toBe(2);
  expect(auswahl(1, 0)).toBe(0);
});
