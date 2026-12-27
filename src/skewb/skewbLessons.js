// The lessons for a Skewb: the first way, and a faster one. The words are in enSkewb.js, under the same ids. What a step can
// have is explained in lessons.js.
import { getOther } from "../puzzles/puzzles.js";
import { SKEWB, invertAlgorithm } from "./skewbMoves.js";
import {
  ALL_SKEWB_STICKERS,
  CENTRE_END,
  CENTRE_START,
  CORNER_END,
  CORNER_START,
  FIRST,
  LAST_CENTRES,
  LAST_CORNERS,
  LAST_ENDS,
  MOVE_CENTRES,
  PUT,
  SKEWB_CENTRES,
  SKEWB_CORNER_NAMES,
  SKEWB_STAGES,
  SWAP_FRONT,
  SWAP_RIGHT,
  TURN_CORNERS,
  TWIST,
  WHITE_SIDE,
} from "./skewbStages.js";

export const [SKEWB_LEVEL, SKEWB_FAST_LEVEL] = getOther(SKEWB).levels;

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

// The steps with an algorithm have the names of the cases, so that the trainer finds them.
const makeCaseStep = (id, moves) => ({ id, end: LAST_ENDS[id], moves });

const FOUR_WHEEL_FOUR = [CENTRE_START, "z2", CENTRE_END];

const HOLDS_ON_TABLE = ["", "y ", "y' ", "y2 "];

// With white below at the start and at the end.
const ROW_CASES = [
  `${LAST_CENTRES.overTop} x`,
  `${LAST_CENTRES.aroundRight} z`,
  `${LAST_CENTRES.aroundLeft} z'`,
];

const FAST_LESSONS = [
  {
    id: "skewbTwist",
    steps: [
      { id: "idea", tour: "aside", setup: invertAlgorithm(LAST_CORNERS.four) },
      makeCaseStep("four", ["R U' R'", "B", "x"]),
      makeCaseStep("two", [TWIST, "x", TWIST, "x"]),
      { id: "holding", end: LAST_ENDS.four, moves: ["y'", TWIST, "x"] },
      {
        id: "practice",
        cases: Object.values(LAST_CORNERS).flatMap((algorithm) =>
          HOLDS_ON_TABLE.map((hold) => `${hold}${algorithm}`)
        ),
      },
      { id: "mixed", mixedStage: "skewbTwist" },
    ].map((step) => ({
      shown: SKEWB_STAGES.find(({ id }) => id === "skewbCorners").shown,
      goal: "skewbTwist",
      ...step,
    })),
  },
  {
    id: "skewbRow",
    steps: [
      {
        id: "idea",
        tour: "aside",
        setup: makeSetup(LAST_ENDS.overTop, LAST_CENTRES.overTop),
      },
      makeCaseStep("overTop", ["x'", ...FOUR_WHEEL_FOUR]),
      makeCaseStep("aroundRight", ["z", ...FOUR_WHEEL_FOUR]),
      makeCaseStep("aroundLeft", ["z'", ...FOUR_WHEEL_FOUR]),
      {
        id: "practice",
        cases: ROW_CASES.flatMap((algorithm) =>
          HOLDS_ON_TABLE.map((hold) => `${hold}${algorithm}`)
        ),
      },
    ].map((step) => ({ goal: "skewbFive", ...step })),
  },
  {
    id: "skewbFive",
    steps: [
      {
        id: "one",
        tour: "aside",
        setup: invertAlgorithm(LAST_CENTRES.swapFront),
      },
      makeCaseStep("swapFront", SWAP_FRONT),
      makeCaseStep("swapRight", SWAP_RIGHT),
      {
        id: "others",
        end: "z' y'",
        moves: ["z'", ...FOUR_WHEEL_FOUR, "y", ...FOUR_WHEEL_FOUR],
      },
      {
        id: "decide",
        tour: "aside",
        setup: invertAlgorithm(`y' ${LAST_CENTRES.swapRight}`),
      },
      {
        id: "practice",
        cases: [
          ...ROW_CASES,
          `y ${ROW_CASES[0]}`,
          ...[LAST_CENTRES.swapFront, LAST_CENTRES.swapRight].flatMap(
            (algorithm) => HOLDS_ON_TABLE.map((hold) => `${hold}${algorithm}`)
          ),
        ],
      },
      { id: "mixed", mixedStage: "skewbFive" },
    ].map((step) => ({ goal: "skewbFive", ...step })),
  },
  {
    id: "skewbSolveFaster",
    steps: [
      {
        id: "start",
        shown: WHITE_SIDE,
        moves: [PUT.front, `y ${PUT.right}`, `y ${PUT.front}`],
      },
      {
        id: "full",
        goal: "skewbFive",
        mixedStage: "skewbStart",
        showStages: true,
        showPauses: true,
      },
    ],
  },
];

const addLevel = (level) => (lesson) => ({
  ...lesson,
  level,
  steps: lesson.steps.map((step) => ({ shown: ALL_SKEWB_STICKERS, ...step })),
});

export const SKEWB_LESSONS = [
  ...LESSONS.map(addLevel(SKEWB_LEVEL)),
  ...FAST_LESSONS.map(addLevel(SKEWB_FAST_LEVEL)),
];
