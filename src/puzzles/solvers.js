// How each puzzle that is no cube is solved, for the screens with a cube. Every method of
// puzzles.js is here.
import { MEGAMINX } from "./megaminx/minxMoves.js";
import { solveMegaminx, solveMegaminxFast } from "./megaminx/minxSolver.js";
import { PYRAMID } from "./pyramid/pyramidMoves.js";
import { solvePyramidShortest } from "./pyramid/pyramidShortest.js";
import { solvePyramid, solvePyramidFast } from "./pyramid/pyramidSolver.js";
import { SKEWB } from "./skewb/skewbMoves.js";
import { solveSkewbShortest } from "./skewb/skewbShortest.js";
import { solveSkewb, solveSkewbFast } from "./skewb/skewbSolver.js";
import { SQUARE1, readState } from "./square1/square1Moves.js";
import { findShortWay } from "./square1/square1Search.js";
import { solveSquare1, solveSquare1Fast } from "./square1/square1Solver.js";

// beginner and fast give parts with their reasons, and computer only gives the moves.
export const OTHER_SOLVERS = {
  [PYRAMID]: {
    beginner: solvePyramid,
    fast: solvePyramidFast,
    computer: solvePyramidShortest,
  },
  [SKEWB]: {
    beginner: solveSkewb,
    fast: solveSkewbFast,
    computer: solveSkewbShortest,
  },
  [SQUARE1]: {
    beginner: solveSquare1,
    fast: solveSquare1Fast,
    computer: (square1) => findShortWay(readState(square1)),
  },
  [MEGAMINX]: {
    beginner: solveMegaminx,
    fast: solveMegaminxFast,
  },
};
