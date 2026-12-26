// The lessons for a Skewb. The words are in enSkewb.js, under the same ids. What a step can
// have is explained in lessons.js.
import { invertAlgorithm } from "./skewbMoves.js";
import {
  ALL_SKEWB_STICKERS,
  CENTRE_END,
  CENTRE_START,
  CORNER_END,
  CORNER_START,
  FIRST,
  MOVE_CENTRES,
  PUT,
  SKEWB_CENTRES,
  SKEWB_CORNER_NAMES,
  SKEWB_STAGES,
  TURN_CORNERS,
} from "./skewbStages.js";

export const SKEWB_LEVEL = 28;

// How the solved Skewb is held at the end, for algorithms that are not done with white
// below: with yellow in front, on the right or on the left. Half a turn like a wheel brings
// yellow from one side to the other.
const YELLOW_IN_FRONT = "x'";
const YELLOW_ON_THE_RIGHT = "z";
const YELLOW_ON_THE_LEFT = "z'";

const makeSetup = (end, algorithm) => `${end} ${invertAlgorithm(algorithm)}`;

const makeStageLesson = (id, steps, goal = {}) => {
  const { shown } = SKEWB_STAGES.find((stage) => stage.id === id);
  return {
    id,
    steps: [
      { id: "goal", shown, tour: "aside", ...goal },
      ...steps.map((step) => ({ shown, goal: id, ...step })),
      { id: "mixed", shown, goal: id, mixedStage: id },
    ],
  };
};

const LESSONS = [
  {
    id: "skewbMeet",
    steps: [
      { id: "shape", tour: "around" },
      { id: "corners", shown: SKEWB_CORNER_NAMES, tour: "around" },
      { id: "centres", shown: SKEWB_CENTRES, tour: "around" },
      { id: "hold", tour: "aside" },
      { id: "quiz", questions: ["skewbCorner", "skewbCentre"] },
    ],
  },
  {
    id: "skewbMoves",
    steps: [
      {
        id: "letters",
        focus: [],
        isDemo: true,
        views: ["right", "right", "right", "farRight"],
        moves: ["R R'", "L L'", "U U'", "B B'"],
      },
      { id: "three", focus: [], isDemo: true, moves: ["R", "R", "R"] },
      { id: "quiz", questions: ["skewbTurns", "skewbStays"] },
      {
        id: "whole",
        focus: [],
        isDemo: true,
        moves: ["y y'", "x x'", "z z'", "z2"],
      },
      {
        id: "practice",
        goal: "skewbSides",
        cases: ["R", "L'", "U", "R'", "L", "U'", "B", "B'"],
      },
    ],
  },
  makeStageLesson(
    "skewbStart",
    // The other white corners are there too, but grey. So these have no goal.
    Object.entries({ fromLeft: FIRST.front, fromRight: FIRST.right }).map(
      ([id, turn]) => ({
        id,
        shown: ["D", "DLB"],
        goal: undefined,
        moves: [turn],
      })
    )
  ),
  makeStageLesson(
    "skewbLayer",
    [
      { id: "find", setup: invertAlgorithm(PUT.front) },
      { id: "front", moves: PUT.front.split(" ") },
      { id: "right", moves: PUT.right.split(" ") },
      { id: "away", moves: [PUT.left, "y2", PUT.back] },
      { id: "rule", setup: invertAlgorithm(PUT.right) },
      { id: "stuck", moves: [PUT.front, PUT.right] },
      {
        id: "practice",
        cases: [
          ...Object.values(PUT),
          `y2 ${PUT.front}`,
          `y ${PUT.right}`,
          `y' ${PUT.left}`,
          `y2 ${PUT.back}`,
          `${PUT.front} ${PUT.right}`,
        ],
      },
    ],
    { view: "below" }
  ),
  makeStageLesson(
    "skewbCorners",
    [
      {
        id: "look",
        tour: "aside",
        setup: makeSetup(YELLOW_IN_FRONT, TURN_CORNERS),
      },
      {
        id: "turn",
        end: YELLOW_IN_FRONT,
        moves: [CORNER_START, "z2", CORNER_END],
      },
      {
        id: "twice",
        end: YELLOW_IN_FRONT,
        moves: [
          ...[CORNER_START, "z2", CORNER_END],
          ...["z", CORNER_START, "z2", CORNER_END],
        ],
      },
      {
        id: "practice",
        end: YELLOW_IN_FRONT,
        cases: [
          TURN_CORNERS,
          `z ${TURN_CORNERS}`,
          `z' ${TURN_CORNERS}`,
          `z2 ${TURN_CORNERS}`,
        ],
      },
    ],
    { setup: YELLOW_IN_FRONT }
  ),
  makeStageLesson(
    "skewbTop",
    [
      {
        id: "move",
        end: YELLOW_IN_FRONT,
        moves: [CENTRE_START, "z2", CENTRE_END],
      },
      {
        id: "practice",
        end: YELLOW_IN_FRONT,
        cases: [
          MOVE_CENTRES,
          `z ${MOVE_CENTRES}`,
          `z' ${MOVE_CENTRES}`,
          `z2 ${MOVE_CENTRES}`,
        ],
      },
    ],
    { setup: makeSetup(YELLOW_IN_FRONT, MOVE_CENTRES) }
  ),
  makeStageLesson(
    "skewbSides",
    [
      {
        id: "look",
        tour: "aside",
        setup: makeSetup(YELLOW_ON_THE_LEFT, MOVE_CENTRES),
      },
      {
        id: "once",
        end: YELLOW_ON_THE_LEFT,
        moves: [CENTRE_START, "z2", CENTRE_END],
      },
      {
        id: "holding",
        end: YELLOW_ON_THE_RIGHT,
        moves: ["z2", CENTRE_START, "z2", CENTRE_END],
      },
      {
        id: "none",
        end: YELLOW_ON_THE_RIGHT,
        moves: [
          ...[CENTRE_START, "z2", CENTRE_END],
          ...["x2", CENTRE_START, "z2", CENTRE_END],
        ],
      },
      {
        id: "practice",
        end: YELLOW_ON_THE_LEFT,
        cases: [
          MOVE_CENTRES,
          `x ${MOVE_CENTRES}`,
          `x' ${MOVE_CENTRES}`,
          `x2 ${MOVE_CENTRES}`,
          `z2 ${MOVE_CENTRES}`,
        ],
      },
    ],
    { tour: "around" }
  ),
  {
    id: "skewbSolve",
    steps: [
      {
        id: "full",
        goal: "skewbSides",
        mixedStage: "skewbStart",
        showStages: true,
      },
    ],
  },
];

export const SKEWB_LESSONS = LESSONS.map((lesson) => ({
  ...lesson,
  level: SKEWB_LEVEL,
  steps: lesson.steps.map((step) => ({ shown: ALL_SKEWB_STICKERS, ...step })),
}));
