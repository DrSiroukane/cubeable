import { describe, expect, it } from "vitest";
import {
  ROWS,
  SQUARE1_ENTRIES,
  STRAIGHT,
  TURNED,
  findSquare1Setup,
  fits,
  isEntryFull,
  makeEmptySquare1,
  placePieces,
  readSquare1Entries,
} from "./square1Entry.js";
import {
  formatMove,
  getNameOfCode,
  getSolvedSquare1,
  makeCube,
  makeScramble,
  readState,
} from "./square1Moves.js";

const scramble = () => makeCube(makeScramble().map(formatMove).join(" "));

describe("a real Square-1", () => {
  it("has 16 pieces to choose from, in four rows", () => {
    expect(ROWS.map((row) => row.length)).toEqual([4, 4, 4, 4]);
    expect(
      ROWS.map((row) => new Set(row.map((code) => getNameOfCode(code)[0])))
    ).toEqual(["U", "D", "U", "D"].map((letter) => new Set(letter)));
    expect(SQUARE1_ENTRIES).toHaveLength(18);
    expect(new Set(SQUARE1_ENTRIES).size).toBe(18);
  });

  it("is read from the cut in front to the right", () => {
    const entries = readSquare1Entries(getSolvedSquare1());
    expect(isEntryFull(entries)).toBe(true);
    const names = entries.slice(0, 16).map(getNameOfCode);
    expect(names.slice(0, 3)).toEqual(["UF", "URF", "UR"]);
    expect(names.slice(8, 11)).toEqual(["DF", "DRF", "DR"]);
    expect(entries.at(-1)).toBe(STRAIGHT);
    expect(readSquare1Entries(makeCube("/")).at(-1)).toBe(TURNED);
    // A corner lies over the cut.
    expect(readSquare1Entries(makeCube("(2,0)"))).toEqual(makeEmptySquare1());
  });

  it("fills up piece by piece", () => {
    expect(placePieces(makeEmptySquare1())).toEqual({
      placed: [],
      next: { layer: "U", start: 0 },
    });
    const cube = scramble();
    const entries = readSquare1Entries(cube);
    for (let count = 0; count < 16; count++) {
      const some = entries.map((code, index) => (index < count ? code : null));
      const { placed, next } = placePieces(some);
      expect(placed).toHaveLength(count);
      expect(fits(entries[count], next)).toBe(true);
    }
    const { placed, next } = placePieces(entries);
    expect(next).toBe(null);
    for (const { name, layer, start } of placed) {
      expect(cube.find((piece) => piece.name === name)).toMatchObject({
        layer,
        start,
      });
    }
  });

  it("has no corner over the cut", () => {
    const [corner] = ROWS[0];
    const [edge] = ROWS[2];
    const getStarts = (code) =>
      Array.from({ length: 12 }, (_, start) => start).filter((start) =>
        fits(code, { start })
      );
    expect(getStarts(corner)).toEqual([0, 1, 2, 3, 4, 6, 7, 8, 9, 10]);
    expect(getStarts(edge)).toHaveLength(12);
  });

  it("gets the moves that lead to it", () => {
    for (let count = 0; count < 10; count++) {
      const cube = scramble();
      const setup = findSquare1Setup(readSquare1Entries(cube));
      expect(readState(makeCube(setup))).toEqual(readState(cube));
    }
    expect(findSquare1Setup(readSquare1Entries(getSolvedSquare1()))).toBe("");
  }, 60_000);
});
