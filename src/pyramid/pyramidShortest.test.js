import { describe, expect, it } from "vitest";
import {
  isSolvedHoweverHeld,
  makeCube,
  parseAlgorithm,
} from "./pyramidMoves.js";
import { makePyramidScramble } from "./pyramidScramble.js";
import { solvePyramidShortest } from "./pyramidShortest.js";

// Always the same ones, so that a mistake does not come and go.
const makeRandom = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

const split = (moves) => moves.split(" ").filter(Boolean);

describe("the shortest solution of a pyramid", () => {
  it("solves any pyramid, however it is held, in 11 turns and the tips", () => {
    const random = makeRandom(5);
    const lengths = [];
    for (const hold of ["", "y", "y'"]) {
      for (let count = 0; count < 20; count++) {
        const setup = `${makePyramidScramble(random)} ${hold}`.trim();
        const solution = solvePyramidShortest(makeCube(setup));
        expect(isSolvedHoweverHeld(makeCube(`${setup} ${solution}`))).toBe(
          true
        );
        const turns = split(solution).filter((move) => /[ULRB]/.test(move));
        const tips = split(solution).filter((move) => /[ulrb]/.test(move));
        expect(split(solution)).toEqual([...tips, ...turns]);
        expect(tips.length).toBeLessThanOrEqual(4);
        lengths.push(turns.length);
      }
    }
    expect(Math.max(...lengths)).toBeLessThanOrEqual(11);
    // Shorter than the scramble, which has 11 for each of them.
    const total = lengths.reduce((sum, length) => sum + length, 0);
    expect(total / lengths.length).toBeLessThan(10);
  });

  it.each([
    ["", ""],
    ["u", "u'"],
    ["y", ""],
    ["R U'", "U R'"],
    ["y L' b U y'", "b' U' L"],
  ])("finds the way back of %s", (setup, solution) => {
    const found = solvePyramidShortest(makeCube(setup));
    expect(split(found)).toHaveLength(split(solution).length);
    expect(isSolvedHoweverHeld(makeCube(`${setup} ${found}`))).toBe(true);
    expect(() => parseAlgorithm(found)).not.toThrow();
  });
});
