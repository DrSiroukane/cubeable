import { describe, expect, it } from "vitest";
import {
  SOLVED_STATE,
  canSlash,
  formatMove,
  makeScramble,
  readLayerMove,
  turnState,
} from "./square1Moves.js";
import { findShortWay } from "./square1Search.js";

const scramble = () =>
  turnState(SOLVED_STATE, makeScramble().map(formatMove).join(" "));

const countSlashes = (moves) => moves.split("/").length - 1;

describe("the short solution of a Square-1", () => {
  it("solves any of them, with few slashes", () => {
    for (let count = 0; count < 25; count++) {
      const state = scramble();
      const solution = findShortWay(state);
      expect(turnState(state, solution)).toEqual(SOLVED_STATE);
      expect(countSlashes(solution)).toBeLessThanOrEqual(15);
      // Never two of the same kind after each other.
      const kinds = solution
        .split(" ")
        .map((notation) => (readLayerMove(notation) ? "turn" : notation));
      expect(kinds.join(" ")).not.toMatch(/turn turn|\/ \//);
    }
  }, 60_000);

  it("never needs more slashes than it was scrambled with", () => {
    for (const setup of [
      "",
      "(3,0)",
      "/",
      "(1,0) / (-1,0)",
      "(0,-1) / (1,-2) / (0,3)",
      "/ (3,0) / (0,-3) /",
    ]) {
      const state = turnState(SOLVED_STATE, setup);
      const solution = findShortWay(state);
      expect(turnState(state, solution)).toEqual(SOLVED_STATE);
      expect(countSlashes(solution)).toBeLessThanOrEqual(countSlashes(setup));
    }
  });

  it("also starts from a layer that is on its way", () => {
    const state = turnState(SOLVED_STATE, "(2,0)");
    expect(canSlash(state)).toBe(false);
    expect(findShortWay(state)).toBe("(-2,0)");
  });

  it("knows the parity: two edges alone need a long way", () => {
    const state = { ...SOLVED_STATE, top: "bAAaBBcCCdDD" };
    const solution = findShortWay(state);
    expect(turnState(state, solution)).toEqual(SOLVED_STATE);
    expect(countSlashes(solution)).toBeGreaterThan(7);
  }, 60_000);
});
