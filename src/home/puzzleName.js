import { BLIND_PUZZLES, getSizeOfPuzzle } from "../lessons/lessons";
import { app } from "../lessons/words";
import { PYRAMID } from "../pyramid/pyramidMoves";
import { SKEWB } from "../skewb/skewbMoves";

// puzzle: a size of cube, or another kind of lessons.
export const getPuzzleName = (puzzle) => {
  if (puzzle === PYRAMID) return app.pyramid;
  if (puzzle === SKEWB) return app.skewb;
  const getName = BLIND_PUZZLES.includes(puzzle) ? app.blindPuzzle : app.puzzle;
  return getName(getSizeOfPuzzle(puzzle));
};
