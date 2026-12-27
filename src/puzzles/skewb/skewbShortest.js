// Solves a Skewb in the fewest turns, which are never more than 11. It searches from the
// solved Skewb and from the scrambled one, until they meet.
import { viewStickers } from "../../solvers/stages.js";
import {
  SKEWB_TURNS,
  listTurns,
  readSkewbPosition,
  spread,
} from "./skewbSearch.js";

const SOLVED = 0;
export const TURNS_FROM_SOLVED = 6;
const TURNS_FROM_SCRAMBLED = 5;

let fromSolved = null;

// Every position that is so near, as spread gives it.
export const getFromSolved = () => {
  fromSolved ??= spread(SOLVED, TURNS_FROM_SOLVED).came;
  return fromSolved;
};

// Each letter has a turn and the same one backwards.
const turnBack = (turn) => turn ^ 1;

export const goBackToSolved = (position) =>
  listTurns(getFromSolved(), position).reverse().map(turnBack);

export const solveSkewbShortest = (skewb) => {
  const known = getFromSolved();
  const { came, end } = spread(
    readSkewbPosition(viewStickers(skewb)),
    TURNS_FROM_SCRAMBLED,
    (position) => known.has(position)
  );
  if (end === null) throw new Error("Cannot solve this Skewb");
  return [...listTurns(came, end), ...goBackToSolved(end)]
    .map((turn) => SKEWB_TURNS[turn])
    .join(" ");
};
