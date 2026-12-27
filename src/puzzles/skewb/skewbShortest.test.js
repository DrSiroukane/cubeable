import { describe, expect, it } from "vitest";
import { viewStickers } from "../../solvers/stages.js";
import {
  SKEWB_HOLDS,
  isSolvedHoweverHeld,
  makeCube,
  makeScramble,
} from "./skewbMoves.js";
import { readSkewbPosition, spread } from "./skewbSearch.js";
import { solveSkewbShortest } from "./skewbShortest.js";

const countTurns = (moves) => moves.split(" ").filter(Boolean).length;

const scramble = () =>
  makeScramble()
    .map(({ id }) => id)
    .join(" ");

describe("the shortest solution of a Skewb", () => {
  it("knows how many positions so many turns can reach", () => {
    // The numbers that are known for a Skewb.
    const known = [1, 8, 48, 288, 1728, 10248];
    const { came } = spread(0, known.length - 1);
    expect(came.size).toBe(known.reduce((sum, count) => sum + count, 0));
  });

  it("solves any Skewb in at most 11 turns, however it is held", () => {
    for (let count = 0; count < 200; count++) {
      const start = `${SKEWB_HOLDS[count % SKEWB_HOLDS.length]} ${scramble()}`;
      const solution = solveSkewbShortest(makeCube(start));
      expect(isSolvedHoweverHeld(makeCube(`${start} ${solution}`))).toBe(true);
      expect(countTurns(solution)).toBeLessThanOrEqual(11);
    }
  });

  it("never needs more turns than it was scrambled with", () => {
    expect(solveSkewbShortest(makeCube("x y"))).toBe("");
    expect(solveSkewbShortest(makeCube("z R"))).toBe("R'");
    expect(solveSkewbShortest(makeCube("R L' U"))).toBe("U' L R'");
    expect(
      countTurns(solveSkewbShortest(makeCube("R L' U B' R L' U B")))
    ).toBeLessThanOrEqual(8);
  });

  it("sees each position as the same one, however it is held", () => {
    // Four turns around the corner that points at you, so nothing is mixed.
    const numbers = SKEWB_HOLDS.map((hold) =>
      readSkewbPosition(viewStickers(makeCube(hold)))
    );
    expect(new Set(numbers)).toEqual(new Set([0]));
  });
});
