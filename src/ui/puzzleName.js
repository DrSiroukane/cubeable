import { BLIND_PUZZLES, getSizeOfPuzzle } from "../lessons/lessons";
import { app } from "../localization/words";
import { getWordsOf, isOther } from "../puzzles/puzzles";

// puzzle: a size of cube, or another kind of lessons.
export const getPuzzleName = (puzzle) => {
  if (isOther(puzzle)) return getWordsOf(app, puzzle);
  const getName = BLIND_PUZZLES.includes(puzzle) ? app.blindPuzzle : app.puzzle;
  return getName(getSizeOfPuzzle(puzzle));
};
