import { describe, expect, it } from "vitest";
import {
  SOLVED_STATE,
  canSlash,
  invertAlgorithm,
  turnState,
} from "./square1Moves.js";
import {
  listShapes,
  makeSquare1Scramble,
  pickRandomState,
} from "./square1Scramble.js";
import { findShortWay, isNear } from "./square1Search.js";
import { isCubeShape } from "./square1Stages.js";

const countMoves = (moves) => moves.split(" ").length;

describe("the scrambles of a Square-1", () => {
  it("know every shape where / goes", () => {
    // The number that is known for a Square-1.
    expect(listShapes()).toHaveLength(3678);
  });

  it("begin with any position, with every piece in it", () => {
    let numCubes = 0;
    for (let count = 0; count < 300; count++) {
      const state = pickRandomState();
      expect(canSlash(state)).toBe(true);
      const codes = new Set(state.top + state.bottom);
      expect(codes.size).toBe(16);
      if (isCubeShape(state)) numCubes++;
    }
    // Only 4 of the 3678 shapes are one, held this way.
    expect(numCubes).toBeLessThan(20);
  });

  it("are not too short and not too long", () => {
    for (let count = 0; count < 30; count++) {
      const scramble = makeSquare1Scramble();
      const state = turnState(SOLVED_STATE, scramble);
      expect(canSlash(state)).toBe(true);
      expect(isNear(state, 5)).toBe(false);
      expect(turnState(state, invertAlgorithm(scramble))).toEqual(SOLVED_STATE);
      expect(countMoves(scramble)).toBeGreaterThan(10);
      expect(countMoves(scramble)).toBeLessThan(34);
    }
  }, 60_000);

  it("know when a position is too near", () => {
    const state = turnState(SOLVED_STATE, "(1,0) / (3,0) / (-1,0)");
    expect(isNear(state, 5)).toBe(true);
    expect(turnState(state, findShortWay(state))).toEqual(SOLVED_STATE);
  });
});
