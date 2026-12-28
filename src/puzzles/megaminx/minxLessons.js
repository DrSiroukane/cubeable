// The lessons for a Megaminx: the first way, and a faster one. The words are in enMinx.js,
// under the same ids. What a step can have is explained in lessons.js.
import { getOther } from "../puzzles.js";
import {
  MEGAMINX,
  MINX_CENTRES,
  MINX_CORNERS,
  MINX_EDGES,
  invertAlgorithm,
} from "./minxMoves.js";
import {
  ALL_MINX_STICKERS,
  FAST_MEGAMINX_STAGES,
  GREY_FACE,
  LAST_MINX_CORNERS,
  LAST_MINX_EDGES,
  MEGAMINX_STAGES,
  MOVE_TOP_CORNERS,
  MOVE_TOP_EDGES,
  PUT_CORNER,
  PUT_EDGE,
  SIDE_CORNER,
  SIDE_EDGE,
  TOP_STAR,
  TWIST_CORNER,
  UPPER_CORNER,
  UPPER_EDGE,
} from "./minxStages.js";

export const [MINX_LEVEL, MINX_FAST_LEVEL] = getOther(MEGAMINX).levels;

const HOLDS = ["", "y ", "y2 ", "y2' ", "y' "];

const split = (algorithm) => algorithm.split(" ");

const join = (groups) => groups.join(" ");

const fromAllSides = (algorithms) =>
  algorithms.flatMap((algorithm) => HOLDS.map((hold) => `${hold}${algorithm}`));

const makeStageLesson = (stages, id, steps, goal = {}) => {
  const { shown } = stages.find((stage) => stage.id === id);
  return {
    id,
    steps: [
      { id: "goal", shown, tour: "aside", ...goal },
      ...steps.map((step) => ({ shown, goal: id, ...step })),
      { id: "mixed", shown, goal: id, mixedStage: id },
    ],
  };
};

const makeLesson = (...rest) => makeStageLesson(MEGAMINX_STAGES, ...rest);
const makeFastLesson = (...rest) =>
  makeStageLesson(FAST_MEGAMINX_STAGES, ...rest);

const TWICE = [TWIST_CORNER, TWIST_CORNER];

// Two corners that are wrong in opposite ways, or three in the same way.
const TWIST_TWO = [...TWICE, "U'", ...TWICE, ...TWICE, "U"];
const TWIST_THREE = [...TWICE, "U'", ...TWICE, "U'", ...TWICE, "U2"];

const LESSONS = [
  {
    id: "minxMeet",
    steps: [
      { id: "shape", tour: "around" },
      { id: "edges", shown: MINX_EDGES, tour: "around" },
      { id: "corners", shown: MINX_CORNERS, tour: "around" },
      { id: "centres", shown: MINX_CENTRES, tour: "around" },
      { id: "hold", tour: "aside" },
      { id: "quiz", questions: ["minxEdge", "minxCorner", "minxCentre"] },
    ],
  },
  {
    id: "minxMoves",
    steps: [
      {
        id: "letters",
        focus: [],
        isDemo: true,
        views: ["right", "right", "right", "left"],
        moves: ["U U'", "F F'", "R R'", "L L'"],
      },
      {
        id: "lower",
        focus: [],
        isDemo: true,
        views: ["right", "left", "farRight", "farLeft"],
        moves: ["DR DR'", "DL DL'", "BR BR'", "BL BL'"],
      },
      {
        id: "five",
        focus: [],
        isDemo: true,
        moves: ["R", "R", "R", "R", "R"],
      },
      { id: "double", focus: [], isDemo: true, moves: ["R2", "R2'"] },
      {
        id: "whole",
        focus: [],
        isDemo: true,
        moves: ["y y'", "x x'", "z z'"],
      },
      { id: "quiz", questions: ["minxTurns"] },
      {
        id: "practice",
        goal: "minxTwist",
        cases: ["R", "U'", "F", "L'", "DR", "DL'", "R2", "U2'"],
      },
    ],
  },
  makeLesson(
    "minxStar",
    [
      // The other white edges are there too, but grey. So these have no goal.
      ...Object.entries({
        turn: ["DR2'"],
        flipped: ["F'", "R'", "DR2"],
        far: ["U2", "F2", "DR2'"],
      }).map(([id, moves]) => ({
        id,
        shown: ["D", "H", "DH"],
        goal: undefined,
        moves,
      })),
      { id: "stuck", moves: ["DR2", "F'", "R'", "DR2"] },
      {
        id: "practice",
        cases: [
          "DR",
          "DR2'",
          "F' R' DR2",
          "y DR2",
          "y2 F DR2'",
          "y' R' DR2",
          "DR2' y DR2'",
        ],
      },
    ],
    { view: "below" }
  ),
  makeLesson(
    "minxCorners",
    [
      { id: "find", setup: invertAlgorithm(PUT_CORNER.right) },
      { id: "right", moves: split(PUT_CORNER.right) },
      { id: "left", moves: split(PUT_CORNER.left) },
      { id: "front", moves: ["DR F2 DR'", "F'", PUT_CORNER.right] },
      { id: "stuck", moves: [PUT_CORNER.right, "F'", PUT_CORNER.right] },
      { id: "practice", cases: fromAllSides(Object.values(PUT_CORNER)) },
    ],
    { view: "below" }
  ),
  makeLesson(
    "minxEdges",
    [
      { id: "find", setup: invertAlgorithm(PUT_EDGE.right) },
      { id: "right", moves: ["F'", "DL' F DL", "F", "DR F' DR'"] },
      { id: "left", moves: ["F", "DR F' DR'", "F'", "DL' F DL"] },
      { id: "stuck", moves: [PUT_EDGE.right, "F2'", PUT_EDGE.right] },
      { id: "practice", cases: fromAllSides(Object.values(PUT_EDGE)) },
    ],
    { view: "below" }
  ),
  makeLesson("minxSides", [
    { id: "first", moves: ["R", "F2"] },
    { id: "corner", moves: ["F'", "R U R'", "F"] },
    { id: "cornerFront", moves: split(SIDE_CORNER.front) },
    { id: "edge", moves: ["F'", UPPER_EDGE.front, "F"] },
    { id: "edgeTop", moves: ["F'", UPPER_EDGE.top, "F"] },
    { id: "around", tour: "around" },
    {
      id: "practice",
      cases: [
        ...["F'", "F2'", "U F2'", "L F'", "R' F2"],
        ...Object.values(SIDE_CORNER),
        ...Object.values(SIDE_EDGE),
      ].flatMap((algorithm) => [algorithm, `y2 ${algorithm}`]),
    },
  ]),
  makeLesson("minxUpper", [
    { id: "right", moves: split(UPPER_CORNER.right) },
    { id: "front", moves: split(UPPER_CORNER.front) },
    { id: "top", moves: ["R U2 R'", "U'", UPPER_CORNER.right] },
    { id: "practice", cases: fromAllSides(Object.values(UPPER_CORNER)) },
  ]),
  makeLesson("minxRing", [
    { id: "front", moves: ["U", "R U' R'", "U'", "F' U F"] },
    { id: "top", moves: ["U'", "F' U F", "U", "R U' R'"] },
    { id: "practice", cases: fromAllSides(Object.values(UPPER_EDGE)) },
  ]),
  makeLesson("minxTopStar", [
    { id: "apart", moves: ["F", "R U R' U'", "F'"] },
    { id: "beside", moves: ["F", "U R U' R'", "F'"] },
    { id: "four", moves: [TOP_STAR.apart, `y2 ${TOP_STAR.beside}`] },
    { id: "practice", cases: fromAllSides(Object.values(TOP_STAR)) },
  ]),
  makeLesson("minxTopEdges", [
    { id: "look", tour: "around", setup: invertAlgorithm(MOVE_TOP_EDGES) },
    { id: "once", moves: ["R U R'", "U", "R U2' R'"] },
    { id: "twice", moves: [MOVE_TOP_EDGES, `y ${MOVE_TOP_EDGES}`, "U2'"] },
    { id: "practice", cases: fromAllSides([MOVE_TOP_EDGES]) },
  ]),
  makeLesson("minxTopCorners", [
    { id: "look", tour: "around", setup: invertAlgorithm(MOVE_TOP_CORNERS) },
    { id: "once", moves: ["U' R' U L", "U' R U L'"] },
    { id: "again", moves: [MOVE_TOP_CORNERS, MOVE_TOP_CORNERS] },
    { id: "practice", cases: fromAllSides([MOVE_TOP_CORNERS]) },
  ]),
  makeLesson("minxTwist", [
    // Everything below is right before the first corner, and mixed up after it.
    {
      id: "four",
      end: invertAlgorithm(join(["U'", ...TWICE, ...TWICE, "U"])),
      focus: ["URF"],
      moves: TWICE,
    },
    {
      id: "more",
      end: invertAlgorithm(join(["U'", ...TWICE, "U"])),
      focus: ["URF"],
      moves: [...TWICE, ...TWICE],
    },
    { id: "next", moves: TWIST_TWO },
    {
      id: "practice",
      cases: fromAllSides([TWIST_TWO.join(" "), TWIST_THREE.join(" ")]),
    },
  ]),
  {
    id: "minxSolve",
    steps: [
      {
        id: "full",
        goal: "minxTwist",
        mixedStage: "minxStar",
        showStages: true,
      },
    ],
  },
];

// The steps with an algorithm have the names of the cases, so that the trainer finds them.
const makeCaseSteps = (algorithms) =>
  Object.entries(algorithms).map(([id, algorithm]) => ({
    id,
    moves: [algorithm],
  }));

// The five shortest ones come first.
export const EASY_FACES = ["three1", "three2", "three3", "three4", "two1"];
export const MORE_FACES = ["two2", "two3", "two4", "four1", "four2", "four3"];
export const LAST_FACES = ["four4", "four5", "four6", "five1", "five2"];

const pick = (names) =>
  Object.fromEntries(names.map((name) => [name, GREY_FACE[name]]));

const getShown = (id) =>
  FAST_MEGAMINX_STAGES.find((stage) => stage.id === id).shown;

const FAST_LESSONS = [
  makeFastLesson(
    "minxPairs",
    [
      { id: "ready", moves: ["DR F' DR'"] },
      { id: "readyLeft", moves: ["DL' F DL"] },
      { id: "join", moves: ["DR F2' DR'", "F2", "DR F' DR'"] },
      {
        id: "practice",
        cases: fromAllSides([
          "DR F' DR'",
          "DL' F DL",
          "F DR F' DR'",
          "F' DL' F DL",
        ]),
      },
      {
        id: "sides",
        goal: "minxSidePairs",
        shown: getShown("minxSidePairs"),
        moves: ["F'", "R U' R'", "F"],
      },
      {
        id: "upper",
        goal: "minxUpperPairs",
        shown: getShown("minxUpperPairs"),
        moves: ["R U' R'"],
      },
      {
        id: "mixedSides",
        goal: "minxUpperPairs",
        shown: getShown("minxUpperPairs"),
        mixedStage: "minxSidePairs",
      },
    ],
    { view: "below" }
  ),
  {
    id: "minxFace",
    steps: [
      { id: "idea", tour: "aside", setup: invertAlgorithm(GREY_FACE.three1) },
      ...makeCaseSteps(pick(EASY_FACES)),
      { id: "practice", cases: fromAllSides(Object.values(pick(EASY_FACES))) },
      { id: "mixed", mixedStage: "minxFace" },
    ].map((step) => ({
      shown: getShown("minxFace"),
      goal: "minxFace",
      ...step,
    })),
  },
  {
    id: "minxFaceMore",
    steps: [
      ...makeCaseSteps(pick(MORE_FACES)),
      { id: "practice", cases: fromAllSides(Object.values(pick(MORE_FACES))) },
    ].map((step) => ({
      shown: getShown("minxFace"),
      goal: "minxFace",
      ...step,
    })),
  },
  {
    id: "minxFaceLast",
    steps: [
      ...makeCaseSteps(pick(LAST_FACES)),
      { id: "practice", cases: fromAllSides(Object.values(GREY_FACE)) },
    ].map((step) => ({
      shown: getShown("minxFace"),
      goal: "minxFace",
      ...step,
    })),
  },
  makeFastLesson(
    "minxLastCorners",
    [
      ...makeCaseSteps(LAST_MINX_CORNERS),
      {
        id: "practice",
        cases: fromAllSides(Object.values(LAST_MINX_CORNERS)),
      },
    ],
    { setup: invertAlgorithm(LAST_MINX_CORNERS.short) }
  ),
  makeFastLesson(
    "minxLastEdges",
    [
      ...makeCaseSteps(LAST_MINX_EDGES),
      {
        id: "twice",
        moves: [LAST_MINX_EDGES.one, `y ${LAST_MINX_EDGES.one}`],
      },
      { id: "practice", cases: fromAllSides(Object.values(LAST_MINX_EDGES)) },
    ],
    { setup: invertAlgorithm(LAST_MINX_EDGES.one) }
  ),
  {
    id: "minxSolveFaster",
    steps: [
      {
        id: "full",
        goal: "minxLastEdges",
        mixedStage: "minxStar",
        showStages: true,
        showPauses: true,
      },
    ],
  },
];

const addLevel = (level) => (lesson) => ({
  ...lesson,
  level,
  steps: lesson.steps.map((step) => ({ shown: ALL_MINX_STICKERS, ...step })),
});

export const MINX_LESSONS = [
  ...LESSONS.map(addLevel(MINX_LEVEL)),
  ...FAST_LESSONS.map(addLevel(MINX_FAST_LEVEL)),
];
