// What the timer says differently about a puzzle that is no cube. For a cube there is
// nothing here.
import { timer } from "../lessons/words";
import { PYRAMID } from "../pyramid/pyramidMoves";
import { SKEWB } from "../skewb/skewbMoves";
import { SQUARE1 } from "../square1/square1Moves";

export const getPuzzleWords = (cubeSize) =>
  ({
    [PYRAMID]: timer.pyramid,
    [SKEWB]: timer.skewb,
    [SQUARE1]: timer.square1,
  })[cubeSize];
