// The stages of the beginner method for a Skewb, as on the sheet of the 3x3.
import { SKEWB, invertAlgorithm } from "../../puzzles/skewb/skewbMoves.js";
import {
  FIRST,
  MOVE_CENTRES,
  PUT,
  SKEWB_STAGES,
  TURN_CORNERS,
} from "../../puzzles/skewb/skewbStages.js";
import { makeStages } from "./sheetStages.js";

// White is below, so the Skewb is turned over to see it.
const WHITE_ON_TOP = "z2";
// How it is held at the end of a stage: with yellow in front, or on the left or the right.
const YELLOW_IN_FRONT = "x'";
const YELLOW_ON_THE_LEFT = "z'";
const YELLOW_ON_THE_RIGHT = "z";

// The Skewb before these moves.
const before = (moves, end = "") => `${end} ${invertAlgorithm(moves)}`.trim();

// The other white corners are there too, but they do not matter yet.
const FIRST_PIECES = ["D", "DLB"];

const getShown = (stageId) =>
  stageId === "skewbStart"
    ? FIRST_PIECES
    : SKEWB_STAGES.find(({ id }) => id === stageId).shown;

const makeCases = (algorithms) =>
  Object.fromEntries(
    Object.entries(algorithms).map(([id, moves]) => [
      id,
      { setup: before(moves), moves },
    ])
  );

// way: the arrow of the centre that matters.
const STAGES = {
  skewbStart: {
    goal: { setup: WHITE_ON_TOP, isBelow: true },
    cases: makeCases(FIRST),
  },
  skewbLayer: {
    goal: { setup: WHITE_ON_TOP, isBelow: true },
    cases: makeCases(PUT),
  },
  skewbCorners: {
    goal: { setup: YELLOW_IN_FRONT },
    moves: TURN_CORNERS,
    cases: {
      two: { setup: before(TURN_CORNERS, YELLOW_IN_FRONT) },
      four: {
        setup: before(`${TURN_CORNERS} z ${TURN_CORNERS}`, YELLOW_IN_FRONT),
      },
    },
  },
  skewbTop: {
    goal: { setup: YELLOW_IN_FRONT },
    moves: MOVE_CENTRES,
    cases: {
      top: {
        setup: before(MOVE_CENTRES, YELLOW_IN_FRONT),
        way: "UF",
      },
    },
  },
  skewbSides: {
    goal: { setup: "" },
    moves: MOVE_CENTRES,
    cases: {
      one: {
        setup: before(MOVE_CENTRES, YELLOW_ON_THE_LEFT),
        way: "UF",
      },
      none: {
        setup: before(
          `${MOVE_CENTRES} x2 ${MOVE_CENTRES}`,
          YELLOW_ON_THE_RIGHT
        ),
      },
    },
  },
};

const addShown = (id, { goal, cases, ...stage }) => {
  const shown = getShown(id);
  return {
    ...stage,
    goal: { ...goal, shown },
    cases: Object.fromEntries(
      Object.entries(cases).map(([caseId, one]) => [caseId, { ...one, shown }])
    ),
  };
};

export const SKEWB_SHEET_STAGES = makeStages(
  Object.fromEntries(
    Object.entries(STAGES).map(([id, stage]) => [id, addShown(id, stage)])
  ),
  SKEWB
);
