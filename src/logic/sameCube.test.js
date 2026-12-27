import { describe, expect, it } from "vitest";
import { makeCube as makePyramid } from "../puzzles/pyramid/pyramidMoves.js";
import { makeCube as makeSkewb } from "../puzzles/skewb/skewbMoves.js";
import { makeCube as makeSquare1 } from "../puzzles/square1/square1Moves.js";
import { makeCube } from "./moves3x3.js";
import { isSameCube } from "./sameCube.js";

describe("isSameCube", () => {
  it("compares two of any puzzle", () => {
    const check = (make, one, same, other) => {
      expect(isSameCube(make(one), make(same))).toBe(true);
      expect(isSameCube(make(one), make(other))).toBe(false);
    };
    check(makeCube, "R U", "R U F F'", "R U'");
    check(makeCube, "R2", "R' R'", "R");
    check(makePyramid, "R U", "R U L L'", "R U'");
    check(makeSkewb, "R U", "R U L L'", "R U'");
    check(makeSquare1, "(1,0) /", "(1,0) / (3,0) (-3,0)", "(1,0) / (3,0)");
  });
});
