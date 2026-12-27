import { describe, expect, it } from "vitest";
import { viewStickers } from "../../solvers/stages.js";
import {
  isSolvedHoweverHeld,
  makeCube,
  nameAfterCorner,
  turnSkewb,
} from "./skewbMoves.js";
import { makeSkewbScramble } from "./skewbScramble.js";
import { solveSkewbShortest } from "./skewbShortest.js";
import { findWhiteSide } from "./skewbSide.js";
import { WHITE_SIDE, isRight } from "./skewbStages.js";

const isWhiteSideDone = (view) =>
  WHITE_SIDE.every(isRight(nameAfterCorner(view, "DLF")));

describe("scrambles of a Skewb", () => {
  it("have 11 turns, and need at least 7 to solve", () => {
    const scrambles = Array.from({ length: 60 }, () => makeSkewbScramble());
    expect(new Set(scrambles).size).toBe(60);
    const needed = scrambles.map((scramble) => {
      expect(scramble).toMatch(/^([RLUB]'? ){10}[RLUB]'?$/);
      expect(scramble).not.toMatch(/([RLUB])'? \1/);
      const solution = solveSkewbShortest(makeCube(scramble));
      expect(isSolvedHoweverHeld(makeCube(`z2 ${scramble} ${solution}`))).toBe(
        true
      );
      return solution.split(" ").length;
    });
    expect(Math.min(...needed)).toBeGreaterThanOrEqual(7);
    // Any position is as likely, and most of them need 8 or 9.
    expect(new Set(needed).size).toBeGreaterThan(1);
  });
});

describe("the white side of a Skewb", () => {
  it("is found in the fewest turns, for the way it is held", () => {
    const find = (algorithm) =>
      findWhiteSide(viewStickers(makeCube(algorithm)));
    expect(find("z2")).toEqual([]);
    expect(find("z2 R")).toEqual(["R'"]);
    expect(find("z2 R L")).toHaveLength(2);
  });

  it("is on top after the turns, if it is held like for a scramble", () => {
    for (let count = 0; count < 30; count++) {
      const view = viewStickers(makeCube(`z2 ${makeSkewbScramble()}`));
      const moves = findWhiteSide(view);
      expect(moves.length).toBeLessThanOrEqual(8);
      const turned = turnSkewb(view, moves.join(" "));
      expect(isWhiteSideDone(turned)).toBe(true);
      expect(turned.D.D).toBe("U");
      // One turn fewer is not enough.
      if (moves.length > 0) {
        const before = turnSkewb(view, moves.slice(0, -1).join(" "));
        expect(isWhiteSideDone(before)).toBe(false);
      }
    }
  });
});
