import { describe, expect, it } from "vitest";
import { COLOURS, findHoldColours, getFronts } from "../ui/hold.js";
import { FEMININE, changeColours } from "./holdWords.js";
import { MARKS, markWords } from "./markWords.js";
import { LANGUAGES, loadWords } from "./words.js";
import * as words from "./words.js";

const NAMES = {
  U: "yellow",
  D: "white",
  F: "green",
  B: "blue",
  R: "orange",
  L: "red",
};

// All 24 ways to hold a cube.
const HOLDS = COLOURS.flatMap((top) =>
  getFronts(top).map((front) => findHoldColours({ top, front }))
);
const USUAL = findHoldColours({ top: "U", front: "F" });
const WHITE_TOP = findHoldColours({ top: "D", front: "F" });
const ORANGE_TOP = findHoldColours({ top: "R", front: "D" });

const collect = (value) => {
  if (typeof value === "string") return [value];
  return value && typeof value === "object"
    ? Object.values(value).flatMap(collect)
    : [];
};

const readColours = (text, language) =>
  markWords(text, MARKS[language])
    .map(({ colour }) => colour)
    .filter(Boolean);

describe("the colours for who holds the cube in another way", () => {
  it("are those of a real cube", () => {
    expect(HOLDS).toHaveLength(24);
    expect(new Set(HOLDS.map((hold) => JSON.stringify(hold))).size).toBe(24);
    expect(USUAL).toEqual({ U: "U", F: "F", R: "R", D: "D", B: "B", L: "L" });
    // As at competitions: white on top, green in front, and red on the right.
    expect(WHITE_TOP).toEqual({
      ...{ U: "D", F: "F", R: "L" },
      ...{ D: "U", B: "B", L: "R" },
    });
  });

  it.each(Object.keys(LANGUAGES))("change every text: %s", async (language) => {
    await loadWords(language);
    const texts = collect([
      words.ui.blind,
      words.sheet.blind,
      Object.entries(words.lessons)
        .filter(([id]) => id.startsWith("blind"))
        .map(([, lesson]) => lesson),
    ]).filter((text) => readColours(text, language).length > 0);
    expect(texts.length).toBeGreaterThan(40);
    for (const text of texts) {
      expect(changeColours(text, USUAL, language)).toBe(
        text.replaceAll(FEMININE, "")
      );
      const before = readColours(text, language);
      for (const hold of HOLDS) {
        const expected = before.map((name) => {
          const side = Object.keys(NAMES).find((key) => NAMES[key] === name);
          return NAMES[hold[side]];
        });
        const changed = changeColours(text, hold, language);
        expect(readColours(changed, language), changed).toEqual(expected);
      }
    }
  });

  // Nobody changes a title, as it is also in lists outside of the lessons.
  it.each(Object.keys(LANGUAGES))("are in no title: %s", async (language) => {
    await loadWords(language);
    for (const [id, { title, steps }] of Object.entries(words.lessons)) {
      if (!id.startsWith("blind")) continue;
      const titles = [title, ...Object.values(steps).map((step) => step.title)];
      for (const each of titles)
        expect(readColours(each, language)).toEqual([]);
    }
  });

  it("fit into the sentence", () => {
    const say = (text, language, hold = ORANGE_TOP) =>
      changeColours(text, hold, language);
    // Yellow becomes orange, and green becomes white.
    expect(say("A yellow one, and a green one.", "en")).toBe(
      "An orange one, and a white one."
    );
    expect(say("Yellow is on top.", "en")).toBe("Orange is on top.");
    expect(say("There is an orange one.", "en", WHITE_TOP)).toBe(
      "There is a red one."
    );
    expect(say("Le jaune est en haut, du jaune, le vert devant.", "fr")).toBe(
      "L’orange est en haut, de l’orange, le blanc devant."
    );
    expect(say("L'orange, et de l'orange.", "fr", WHITE_TOP)).toBe(
      "Le rouge, et du rouge."
    );
    expect(say(`Une arête verte, la pièce jaune${FEMININE}.`, "fr")).toBe(
      "Une arête blanche, la pièce orange."
    );
    expect(say(`La pièce jaune${FEMININE}.`, "fr", WHITE_TOP)).toBe(
      "La pièce blanche."
    );
    expect(say("المركز الأصفر والأخضر، وقطعة صفراء", "ar", WHITE_TOP)).toBe(
      "المركز الأبيض والأخضر، وقطعة بيضاء"
    );
  });
});
