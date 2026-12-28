import { afterEach, describe, expect, it } from "vitest";
import { getMovesOfSize } from "../../lessons/lessons.js";
import { getOther } from "../../puzzles/puzzles.js";
import { solvePyramid } from "../../puzzles/pyramid/pyramidSolver.js";
import { solveMegaminx } from "../../puzzles/megaminx/minxSolver.js";
import { solveSkewb } from "../../puzzles/skewb/skewbSolver.js";
import { solveSquare1 } from "../../puzzles/square1/square1Solver.js";
import { solveLikeBeginner } from "../../solvers/beginnerSolver.js";
import { solveBig } from "../../solvers/bigSolver.js";
import { solveHuge } from "../../solvers/hugeSolver.js";
import { solveMini } from "../../solvers/miniSolver.js";
import {
  OWN_SIZES,
  chooseOwnSize,
  findSetup,
  getOwnCube,
  saveCube,
} from "./ownCube.js";

const SOLVERS = {
  2: solveMini,
  3: solveLikeBeginner,
  4: solveBig,
  5: solveHuge,
  pyraminx: solvePyramid,
  skewb: solveSkewb,
  square1: solveSquare1,
  megaminx: solveMegaminx,
};

const SCRAMBLE = "R U F' L2 B D' R2 F U' L B2 D R' U2 F";

const makeScramble = (puzzle) =>
  getOther(puzzle)
    ? getOther(puzzle)
        .moves.makeScramble()
        .map(({ id }) => id)
        .join(" ")
    : SCRAMBLE;

const getStickers = (puzzle) => getOwnCube().stickers[puzzle];

afterEach(() => window.localStorage.clear());

// Most people type in a puzzle when they do not know how to go on. A Skewb with a finished
// white side was once searched forever.
describe("a real puzzle that is solved in part", () => {
  it.each(OWN_SIZES)("is found after each part: %s", async (puzzle) => {
    const { makeCube } = getMovesOfSize(puzzle);
    const scramble = makeScramble(puzzle);
    const parts = SOLVERS[puzzle](makeCube(scramble)).map(({ moves }) => moves);
    // The first ones of a big cube are many, and like each other.
    const step = Math.ceil(parts.length / 6);
    chooseOwnSize(puzzle);
    for (let numDone = 0; numDone <= parts.length; numDone += step) {
      const moves = [scramble, ...parts.slice(0, numDone)].join(" ");
      saveCube(makeCube(moves), "");
      const typed = getStickers(puzzle);
      const setup = await findSetup(typed, puzzle);
      saveCube(makeCube(setup), setup);
      expect(getStickers(puzzle), moves).toEqual(typed);
      expect(() => SOLVERS[puzzle](makeCube(setup))).not.toThrow();
    }
  });
});
