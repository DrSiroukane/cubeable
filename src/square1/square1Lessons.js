// The lessons for a Square-1: the first way, and a faster one. The words are in enSquare1.js, under the same ids. What a step
// can have is explained in lessons.js. hidesLayers: without the flat picture of both layers,
// as long as nobody has explained it. pieces: what lights up, if it is not what changes.
import { getOther } from "../puzzles/puzzles.js";
import {
  LEFT_MIDDLE,
  RIGHT_MIDDLE,
  SQUARE1,
  invertAlgorithm,
} from "./square1Moves.js";
import {
  ALL_SQUARE1_STICKERS,
  CHANGE_ONE_EDGE,
  CHANGE_TWO_EDGES,
  CHANGE_TWO_NEIGHBOURS,
  FAST_SQUARE1_STAGES,
  FIX_MIDDLE,
  MOVE_THREE_EDGES,
  ONE_EDGE_BACK,
  ONE_EDGE_THERE,
  SHAPE_CASES,
  SMALL_TURN,
  SMALL_TURN_BACK,
  SQUARE1_CORNERS,
  SQUARE1_EDGES,
  SQUARE1_STAGES,
  SWAP_ACROSS,
  SWAP_BOTH_CORNERS,
  SWAP_EDGES,
  SWAP_LOWER_CORNERS,
  SWAP_NONE_BELOW,
  SWAP_NONE_ON_TOP,
  SWAP_ONE_PAIR,
  SWAP_OPPOSITE_EDGES,
  SWAP_UPPER_CORNERS,
} from "./square1Stages.js";

export const [SQUARE1_LEVEL, SQUARE1_FAST_LEVEL] = getOther(SQUARE1).levels;

const ALL_STAGES = [...SQUARE1_STAGES, ...FAST_SQUARE1_STAGES];

const makeStageLesson = (id, steps, { hasMixed = true, ...goal } = {}) => {
  const { shown } = ALL_STAGES.find((stage) => stage.id === id);
  return {
    id,
    steps: [
      { id: "goal", shown, tour: "around", ...goal },
      ...steps.map((step) => ({ shown, goal: id, ...step })),
      ...(hasMixed ? [{ id: "mixed", shown, goal: id, mixedStage: id }] : []),
    ],
  };
};

const getShapeMoves = (count) => SHAPE_CASES[count].moves;

// The star with a number of edges between the two corners below, from a cube.
const makeStar = (count, turn = "") =>
  `${invertAlgorithm(getShapeMoves(count).join(" "))} ${turn}`.trim();

// Four edges between the two corners, held so that the examples come before it.
const STAR = makeStar(4, "(0,-5)");
// Here all the corners below have an edge on both sides, so there is the most to do.
const LAST_THREE = "(0,-4) /";
const TWO_THEN_THREE = "(0,-4) /";
const ONE_THEN_TWO = "(0,1) /";
const BEFORE_LAST = `${STAR} ${invertAlgorithm(LAST_THREE)}`;

// A cube whose colours are mixed, for lessons that are only about the shape.
const MIXED_CUBE = "(1,0) / (3,-3) / (-1,0)";

// How the lower layer is turned first, so that there is something to hold right.
const HOLD = { 0: "(0,3)", 1: "(0,-3)", 2: "(0,3)", 3: "(0,3)", 4: "(0,-3)" };

const makeShapeStep = (id, count) => ({
  id,
  end: MIXED_CUBE,
  pieces: TWO_BELOW[count],
  moves: [HOLD[count], ...getShapeMoves(count)],
});

// What lights up: the last two corners below, and the three that finish the star.
const TWO_BELOW = {
  0: ["DRF", "DLB"],
  1: ["DLB", "DLF"],
  2: ["DLB", "URB"],
  3: ["DLF", "URB"],
  4: ["DLF", "ULB"],
};
const LAST_CORNERS = ["URF", "URB", "DLF"];
const FIRST_CORNERS = ["ULB", "ULF", "DRB"];

const QUARTER = "(3,0)";
const HALF = "(6,0)";

const LESSONS = [
  {
    id: "sq1Meet",
    steps: [
      { id: "shape", tour: "around", hidesLayers: true },
      {
        id: "corners",
        shown: SQUARE1_CORNERS,
        tour: "around",
        hidesLayers: true,
      },
      {
        id: "edges",
        shown: SQUARE1_EDGES,
        tour: "around",
        hidesLayers: true,
      },
      {
        id: "middle",
        shown: [LEFT_MIDDLE, RIGHT_MIDDLE],
        tour: "around",
        hidesLayers: true,
      },
      { id: "hold", tour: "aside", hidesLayers: true },
      { id: "picture", tour: "aside" },
      { id: "quiz", questions: ["sq1Corner", "sq1Edge"] },
    ],
  },
  {
    id: "sq1Moves",
    steps: [
      { id: "slash", focus: [], isDemo: true, moves: ["/", "/"] },
      { id: "top", focus: [], isDemo: true, moves: ["(3,0)", "(-3,0)"] },
      { id: "bottom", focus: [], isDemo: true, moves: ["(0,3)", "(0,-3)"] },
      {
        id: "sizes",
        focus: [],
        isDemo: true,
        moves: ["(1,0)", "(2,0)", "(-3,0)"],
      },
      { id: "both", focus: [], isDemo: true, moves: ["(3,-3)", "(-3,3)"] },
      {
        id: "blocked",
        focus: [],
        isDemo: true,
        moves: ["(2,0)", "(1,0)", "/", "/ (-3,0)"],
      },
      { id: "quiz", questions: ["sq1Turns", "sq1Stays"] },
      {
        id: "practice",
        goal: "sq1Middle",
        cases: ["/", "(3,0)", "(0,3)", "/ (3,0)", "/ (0,-3)", "(-3,0) /"],
      },
    ],
  },
  makeStageLesson(
    "sq1Star",
    [
      {
        id: "three",
        goal: undefined,
        pieces: FIRST_CORNERS,
        end: BEFORE_LAST,
        moves: ["(2,0)"],
      },
      {
        id: "below",
        goal: undefined,
        pieces: FIRST_CORNERS,
        end: BEFORE_LAST,
        moves: ["/", HALF],
      },
      {
        id: "last",
        pieces: LAST_CORNERS,
        end: STAR,
        moves: LAST_THREE.split(" "),
      },
      {
        id: "longer",
        pieces: LAST_CORNERS,
        end: STAR,
        moves: [ONE_THEN_TWO, TWO_THEN_THREE, LAST_THREE],
      },
      {
        id: "practice",
        end: STAR,
        cases: [
          LAST_THREE,
          "/",
          "(0,2) /",
          `/ ${LAST_THREE}`,
          `(0,2) / ${LAST_THREE}`,
          `(0,-1) / ${LAST_THREE}`,
          "/ (0,2) /",
          `${ONE_THEN_TWO} ${TWO_THEN_THREE} ${LAST_THREE}`,
        ],
      },
    ],
    { setup: makeStar(2) }
  ),
  makeStageLesson(
    "sq1Shape",
    [
      { id: "count", setup: makeStar(2) },
      makeShapeStep("two", 2),
      makeShapeStep("four", 4),
      makeShapeStep("none", 0),
      makeShapeStep("one", 1),
      makeShapeStep("three", 3),
      {
        id: "practice",
        end: MIXED_CUBE,
        cases: Object.keys(SHAPE_CASES).map((count) =>
          [HOLD[count], ...getShapeMoves(count)].join(" ")
        ),
      },
    ],
    { setup: MIXED_CUBE }
  ),
  makeStageLesson("sq1Corners", [
    {
      id: "small",
      goal: undefined,
      focus: [],
      moves: [SMALL_TURN, "/", "/", SMALL_TURN_BACK],
    },
    { id: "two", moves: [QUARTER, SMALL_TURN, "/", SMALL_TURN_BACK] },
    { id: "one", moves: [SMALL_TURN, "/", QUARTER, "/", SMALL_TURN_BACK] },
    {
      id: "across",
      moves: [SMALL_TURN, "/", "(0,-3) /", "(6,3) /", SMALL_TURN_BACK],
    },
    { id: "four", moves: [SMALL_TURN, "/ (6,6) /", SMALL_TURN_BACK] },
    {
      id: "practice",
      cases: [
        "(1,3) / (-1,0)",
        "(4,0) / (-1,0)",
        "(1,0) / (3,0) / (-1,0)",
        "(1,3) / (6,3) / (-1,0)",
        "(1,0) / (3,3) / (-1,0)",
        "(1,0) / (6,6) / (-1,0)",
      ],
    },
  ]),
  makeStageLesson("sq1Edges", [
    { id: "two", moves: [QUARTER, "(1,0) /", "(-1,-1) /", "(0,1)"] },
    { id: "one", moves: [ONE_EDGE_THERE, "/", ONE_EDGE_BACK.slice(2)] },
    {
      id: "practice",
      cases: [
        CHANGE_ONE_EDGE,
        CHANGE_TWO_EDGES,
        `${QUARTER} ${CHANGE_ONE_EDGE}`,
        `(-3,0) ${CHANGE_ONE_EDGE}`,
        `(0,3) ${CHANGE_ONE_EDGE}`,
        `(3,3) ${CHANGE_TWO_EDGES}`,
        `(0,3) ${CHANGE_TWO_EDGES}`,
      ],
    },
  ]),
  makeStageLesson("sq1Places", [
    {
      id: "look",
      tour: "aside",
      setup: invertAlgorithm(SWAP_UPPER_CORNERS),
    },
    {
      id: "top",
      moves: ["/ (3,-3) /", "(3,0) / (-3,0) /", "(0,3) / (-3,0) /", "(3,0)"],
    },
    {
      id: "bottom",
      moves: ["/ (3,-3) /", "(0,-3) / (0,3) /", "(-3,0) / (0,3) /", "(0,-3)"],
    },
    { id: "none", moves: [SWAP_UPPER_CORNERS, HALF, SWAP_UPPER_CORNERS] },
    {
      id: "practice",
      cases: [
        SWAP_UPPER_CORNERS,
        SWAP_LOWER_CORNERS,
        `${QUARTER} ${SWAP_UPPER_CORNERS}`,
        `${HALF} ${SWAP_UPPER_CORNERS}`,
        `(0,3) ${SWAP_LOWER_CORNERS}`,
        `(0,-3) ${SWAP_LOWER_CORNERS}`,
      ],
    },
  ]),
  makeStageLesson("sq1Sides", [
    { id: "look", tour: "aside", setup: invertAlgorithm(SWAP_EDGES) },
    {
      id: "swap",
      moves: ["(1,-3) /", "(0,3) /", "(-1,-1) /", "(1,-2) /", "(-1,3)"],
    },
    {
      id: "again",
      pieces: ["UF", "UR", "UL"],
      moves: [SWAP_EDGES, QUARTER, SWAP_EDGES],
    },
    {
      id: "last",
      moves: [
        "/ (-3,0) /",
        "(0,3) / (0,-3) /",
        "(0,3) / (2,0) /",
        "(0,2) / (-2,0) /",
        "(4,0) / (0,-2) /",
        "(0,2) / (-1,4) /",
        "(0,-3) / (0,3)",
      ],
    },
    { id: "match", pieces: ["UF", "DF"], moves: [QUARTER, "(0,-3)"] },
    {
      id: "practice",
      cases: [
        SWAP_EDGES,
        `${QUARTER} ${SWAP_EDGES}`,
        `(0,3) ${SWAP_EDGES}`,
        `(-3,3) ${SWAP_EDGES}`,
        SWAP_ONE_PAIR,
        `${QUARTER} ${SWAP_ONE_PAIR}`,
      ],
    },
  ]),
  makeStageLesson(
    "sq1Middle",
    [
      { id: "fix", moves: ["/ (6,0)", "/ (6,0)", "/ (6,0)"] },
      { id: "practice", cases: [FIX_MIDDLE] },
    ],
    { setup: FIX_MIDDLE, tour: "aside", hasMixed: false }
  ),
  {
    id: "sq1Solve",
    steps: [
      {
        id: "full",
        goal: "sq1Middle",
        mixedStage: "sq1Star",
        showStages: true,
      },
    ],
  },
];

// The steps with an algorithm have the names of the cases, so that the trainer finds them.
const FAST_LESSONS = [
  makeStageLesson("sq1Colours", [
    {
      id: "neighbours",
      moves: ["(1,0) /", "(3,0) /", "(-1,-1) /", "(-3,0) /", "(0,1)"],
    },
    {
      id: "others",
      moves: [CHANGE_TWO_EDGES, "(0,3)", CHANGE_ONE_EDGE],
    },
    {
      id: "practice",
      cases: [
        CHANGE_TWO_NEIGHBOURS,
        `${QUARTER} ${CHANGE_TWO_NEIGHBOURS}`,
        `(0,3) ${CHANGE_TWO_NEIGHBOURS}`,
        `(-3,6) ${CHANGE_TWO_NEIGHBOURS}`,
        `${HALF} ${CHANGE_TWO_NEIGHBOURS}`,
        `${QUARTER} ${CHANGE_TWO_EDGES}`,
        `(0,3) ${CHANGE_ONE_EDGE}`,
      ],
    },
  ]),
  makeStageLesson("sq1BothCorners", [
    {
      id: "count",
      tour: "aside",
      setup: invertAlgorithm(SWAP_NONE_BELOW),
    },
    {
      id: "pairs",
      moves: ["(1,0) /", "(-3,0) /", "(3,3) /", "(0,-3) /", "(-1,0)"],
    },
    { id: "none", moves: ["(1,0) /", "(3,-3) /", "(-3,3) /", "(-1,0)"] },
    {
      id: "noneOnTop",
      moves: [
        ...["(1,0) /", "(3,0) /", "(-3,0) /"],
        ...["(3,0) /", "(-3,0) /", "(-1,0)"],
      ],
    },
    {
      id: "noneBelow",
      moves: [
        ...["(1,0) /", "(0,3) /", "(0,-3) /"],
        ...["(0,3) /", "(0,-3) /", "(-1,0)"],
      ],
    },
    { id: "rest", moves: [SWAP_BOTH_CORNERS, HALF, SWAP_BOTH_CORNERS] },
    {
      id: "practice",
      cases: [
        SWAP_BOTH_CORNERS,
        `(3,-3) ${SWAP_BOTH_CORNERS}`,
        `(0,6) ${SWAP_BOTH_CORNERS}`,
        SWAP_ACROSS,
        `(0,3) ${SWAP_NONE_ON_TOP}`,
        `(0,6) ${SWAP_NONE_ON_TOP}`,
        `${QUARTER} ${SWAP_NONE_BELOW}`,
        `(-3,0) ${SWAP_NONE_BELOW}`,
      ],
    },
  ]),
  makeStageLesson("sq1BothEdges", [
    { id: "count", tour: "aside", setup: invertAlgorithm(SWAP_OPPOSITE_EDGES) },
    {
      id: "swap",
      moves: ["(1,-3) /", "(0,3) /", "(-1,-1) /", "(1,-2) /", "(-1,3)"],
    },
    { id: "opposite", moves: ["(1,0) /", "(5,-1) /", "(-5,1) /", "(5,0)"] },
    {
      id: "three",
      moves: [
        ...["(1,0) /", "(5,-1) /", "(-3,0) /"],
        ...["(1,1) /", "(-3,0) /", "(5,0)"],
      ],
    },
    { id: "others", moves: [SWAP_EDGES, "(4,0)", MOVE_THREE_EDGES.slice(6)] },
    {
      id: "last",
      moves: [
        "/ (-3,0) / (0,3) / (0,-3) / (0,3) /",
        "(2,0) / (0,2) / (-2,0) /",
        "(4,0) / (0,-2) / (0,2) /",
        "(-1,4) / (0,-3) / (0,3)",
      ],
    },
    {
      id: "practice",
      cases: [
        SWAP_EDGES,
        `(3,-3) ${SWAP_EDGES}`,
        SWAP_OPPOSITE_EDGES,
        `(3,0) ${SWAP_OPPOSITE_EDGES}`,
        `(0,3) ${SWAP_OPPOSITE_EDGES}`,
        MOVE_THREE_EDGES,
        `(3,0) ${MOVE_THREE_EDGES}`,
        `(0,-3) ${MOVE_THREE_EDGES}`,
        SWAP_ONE_PAIR,
      ],
    },
  ]),
  {
    id: "sq1SolveFaster",
    steps: [
      {
        id: "start",
        focus: [],
        moves: [
          "(1,0) / (3,0) / (-1,-1) / (-3,0) /",
          "(1,1)",
          "/ (3,-3) / (-3,3) / (-1,0)",
        ],
      },
      {
        id: "full",
        goal: "sq1Middle",
        mixedStage: "sq1Star",
        showStages: true,
        showPauses: true,
      },
    ],
  },
];

const addLevel = (level) => (lesson) => ({
  ...lesson,
  level,
  steps: lesson.steps.map((step) => ({ shown: ALL_SQUARE1_STICKERS, ...step })),
});

export const SQUARE1_LESSONS = [
  ...LESSONS.map(addLevel(SQUARE1_LEVEL)),
  ...FAST_LESSONS.map(addLevel(SQUARE1_FAST_LEVEL)),
];
