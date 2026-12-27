// What to say about a puzzle of the user that is no cube. For a cube there is nothing here.
import { own } from "../lessons/words";
import { PYRAMID } from "../pyramid/pyramidMoves";
import { SKEWB } from "../skewb/skewbMoves";
import { SQUARE1 } from "../square1/square1Moves";

export const getOwnWords = (cubeSize) =>
  ({ [PYRAMID]: own.pyramid, [SKEWB]: own.skewb, [SQUARE1]: own.square1 })[
    cubeSize
  ];
