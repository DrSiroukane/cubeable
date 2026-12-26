// What the timer says differently about a puzzle that is no cube. For a cube there is
// nothing here.
import { timer } from "../lessons/words";
import { PYRAMID } from "../pyramid/pyramidMoves";
import { SKEWB } from "../skewb/skewbMoves";

export const getPuzzleWords = (cubeSize) =>
  ({ [PYRAMID]: timer.pyramid, [SKEWB]: timer.skewb })[cubeSize];
