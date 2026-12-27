// The flat picture of a pyramid from above, beside the 3D one, which only shows two sides
// at once.
import { countStages } from "../../solvers/stages.js";
import {
  ALL_PYRAMID_STICKERS,
  FAST_PYRAMID_STAGES,
  PYRAMID_STAGES,
} from "./pyramidStages.js";

// hasWays: with arrows for the edges that have to change places. Later on, the learner
// finds that out from the colours.
const FIGURES = {
  pyraPlaces: { stages: PYRAMID_STAGES, hasWays: true },
  pyraFlip: { stages: PYRAMID_STAGES, hasWays: true },
  pyraEdges: { stages: FAST_PYRAMID_STAGES, hasWays: false },
};

export const hasPyramidFigure = (stageId) => stageId in FIGURES;

// Gives null while the lower part is open, such as in the middle of the moves.
export const findPyramidFigure = (pyramid, stageId) => {
  const { stages, hasWays } = FIGURES[stageId];
  const numDone = countStages(pyramid, stages);
  const index = stages.findIndex(({ id }) => id === stageId);
  // The last edges come after the tips and the yellow side.
  if (numDone < 2) return null;
  return {
    pyramid,
    shown: ALL_PYRAMID_STICKERS,
    hasWays,
    isFinished: numDone > index,
  };
};
