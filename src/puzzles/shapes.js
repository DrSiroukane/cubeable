// How each puzzle that is no cube looks in 3D, for src/three-app.js. Everything else about
// them is in files that need nothing in 3D.
import { createMinxShape } from "./megaminx/minxShape.js";
import { MEGAMINX } from "./megaminx/minxMoves.js";
import { PYRAMID } from "./pyramid/pyramidMoves.js";
import { createPyramidShape } from "./pyramid/pyramidShape.js";
import { SKEWB } from "./skewb/skewbMoves.js";
import { createSkewbShape } from "./skewb/skewbShape.js";
import { SQUARE1 } from "./square1/square1Moves.js";
import { createSquare1Shape } from "./square1/square1Shape.js";

export const SHAPE_MAKERS = {
  [PYRAMID]: createPyramidShape,
  [SKEWB]: createSkewbShape,
  [SQUARE1]: createSquare1Shape,
  [MEGAMINX]: createMinxShape,
};
