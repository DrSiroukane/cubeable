// Solves a pyramid in the fewest turns: first the tips, and then never more than 11.
import { join } from "../../solvers/solverTools.js";
import { viewStickers } from "../../solvers/stages.js";
import { getSolvedPyramid, turnPyramid } from "./pyramidMoves.js";
import { findSolution, getTurns, readPosition } from "./pyramidSearch.js";
import { LOWER_CENTRES, findTipsToTurn } from "./pyramidStages.js";

const MAX_TURNS = 11;

const findTip = (view, letter) =>
  [letter, `${letter}'`].find(
    (move) =>
      findTipsToTurn(turnPyramid(view, move)).length <
      findTipsToTurn(view).length
  );

// Every centre stays at its corner, so those below say how the pyramid is held.
const isHeldLikeSolved = (view) =>
  LOWER_CENTRES.every((name) =>
    Object.values(view[name]).every((face) => name.includes(face))
  );

// The same turn for somebody who holds the pyramid in another way.
const findSameTurn = (move, [hold, back]) => {
  const solved = viewStickers(getSolvedPyramid());
  const wanted = JSON.stringify(turnPyramid(solved, join(hold, move, back)));
  return getTurns()
    .map((turn) => turn.move)
    .find((turn) => JSON.stringify(turnPyramid(solved, turn)) === wanted);
};

const HOLDS = [
  ["", ""],
  ["y", "y'"],
  ["y'", "y"],
];

const findTurns = (view) => {
  const hold = HOLDS.find(([turn]) =>
    isHeldLikeSolved(turnPyramid(view, turn))
  );
  const position = readPosition(turnPyramid(view, hold[0]));
  for (let numTurns = 0; numTurns <= MAX_TURNS; numTurns++) {
    const solution = findSolution(position, numTurns);
    if (solution) return solution.map((move) => findSameTurn(move, hold));
  }
  throw new Error("Cannot solve this pyramid");
};

export const solvePyramidShortest = (pyramid) => {
  const view = viewStickers(pyramid);
  const tips = [..."ulrb"].map((letter) => findTip(view, letter));
  return join(...tips, ...findTurns(view));
};
