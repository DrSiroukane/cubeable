// Where the learner is with a letter: "setup", "swap" or "back".
import { invertAlgorithm, makeCube } from "../../logic/moves3x3.js";
import { isGoalReached } from "../../lessons/lessons.js";
import { BLIND_WAYS } from "../../solvers/blindSolver.js";

// The letter whose place needs no setup.
export const getSwapSpot = (letterKind) => {
  const { turns } = BLIND_WAYS[letterKind];
  return Object.keys(turns).find((letter) => turns[letter] === "");
};

// Where the last whole swap begins, or -1.
const findSwap = (notations, swapMoves) =>
  notations.findLastIndex((_notation, index) =>
    swapMoves.every((move, offset) => notations[index + offset] === move)
  );

// notations: all the turns, position: how many of them are made. isWrong: the swap was made
// after a setup that does not solve the letter, even if it is undone without a mistake. Any
// setup that does counts, not only the one of the lessons.
export const getSetupProgress = (
  { letterKind, stageId },
  setup,
  { notations, position }
) => {
  const swapMoves = BLIND_WAYS[letterKind].swap.split(" ");
  const start = findSwap(notations, swapMoves);
  if (start < 0 || position <= start) return { part: "setup", isWrong: false };
  const before = notations.slice(0, start).join(" ");
  const end = [setup, before, ...swapMoves, invertAlgorithm(before)].join(" ");
  return {
    part: position < start + swapMoves.length ? "swap" : "back",
    isWrong: !isGoalReached(stageId, makeCube(end)),
  };
};
