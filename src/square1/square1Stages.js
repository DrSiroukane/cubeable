// The stages of the way for beginners, with yellow on top and white below. First the shape of
// a cube, then the colours. Pieces are named after their colours, with the letters of the
// faces in the order of stages.js.
import {
  LEFT_MIDDLE,
  RIGHT_MIDDLE,
  SOLVED_STATE,
  findFreeTurns,
  formatMove,
  getNameOfCode,
  getState,
  isCorner,
  joinMoves,
  makeScramble,
  writeLayerMove,
} from "./square1Moves.js";

// From the star, by how many edges are between the two corners below on the shorter way.
// units: how the lower layer is held before, from the cut in front to the right, with C for a
// corner and e for an edge.
export const SHAPE_CASES = {
  0: { units: "eeeeCCCCeeee", moves: ["/ (4,2)", "/ (-1,-2)", "/ (-3,-3) /"] },
  1: {
    units: "CCeCCeeeeeee",
    moves: ["/ (0,2)", "/ (0,3)", "/ (4,0)", "/ (-4,1)", "/ (3,0) /"],
  },
  2: { units: "eeeCCeeCCeee", moves: ["/ (4,2)", "/ (-4,1)", "/ (3,0) /"] },
  3: {
    units: "CCeeeeeCCeee",
    moves: ["/ (0,2)", "/ (0,-3)", "/ (4,0)", "/ (-4,1)", "/ (3,0) /"],
  },
  4: { units: "eeCCeeeeCCee", moves: ["/ (2,2)", "/ (-1,0)", "/ (-3,-3) /"] },
};

// With a small turn of the top before, / keeps the shape of a cube.
export const SMALL_TURN = "(1,0)";
export const SMALL_TURN_BACK = "(-1,0)";

// Changes the edge on top at the right for the one below in front.
export const ONE_EDGE_THERE = "(0,-1) / (1,-2) / (0,3)";
export const ONE_EDGE_BACK = "/ (0,-3) / (-1,2) / (0,1)";
export const CHANGE_ONE_EDGE = `${ONE_EDGE_THERE} ${ONE_EDGE_BACK}`;

// Changes two opposite edges on top for two below.
export const CHANGE_TWO_EDGES = "(1,0) / (-1,-1) / (0,1)";

// The faster way, where both layers are looked at together. It is made of a few more
// algorithms, found with a search for the ones with the fewest /.

// The same for two neighbours: white ones on top in front and on the left, yellow ones below
// in front and on the right.
export const CHANGE_TWO_NEIGHBOURS = "(1,0) / (3,0) / (-1,-1) / (-3,0) / (0,1)";

// Both layers have one pair, which is at the back, and the two corners in front change places.
export const SWAP_BOTH_CORNERS = "(1,0) / (-3,0) / (3,3) / (0,-3) / (-1,0)";

// No layer has a pair: two corners across from each other change places on top and below.
export const SWAP_ACROSS = "(1,0) / (3,-3) / (-3,3) / (-1,0)";

// One layer has a pair, which is on the left, and the other one has none. Only the one
// without a pair turns.
export const SWAP_NONE_ON_TOP =
  "(1,0) / (3,0) / (-3,0) / (3,0) / (-3,0) / (-1,0)";
export const SWAP_NONE_BELOW =
  "(1,0) / (0,3) / (0,-3) / (0,3) / (0,-3) / (-1,0)";

// The edges in front and at the back change places, on top and below.
export const SWAP_OPPOSITE_EDGES = "(1,0) / (5,-1) / (-5,1) / (5,0)";

// Three edges change places, on top and below. The one on the left stays.
export const MOVE_THREE_EDGES =
  "(1,0) / (5,-1) / (-3,0) / (1,1) / (-3,0) / (5,0)";

// The two corners in front on top, or below, change places.
export const SWAP_UPPER_CORNERS =
  "/ (3,-3) / (3,0) / (-3,0) / (0,3) / (-3,0) / (3,0)";
export const SWAP_LOWER_CORNERS =
  "/ (3,-3) / (0,-3) / (0,3) / (-3,0) / (0,3) / (0,-3)";

// The edges in front and on the right change places, on top and below.
export const SWAP_EDGES = "(1,-3) / (0,3) / (-1,-1) / (1,-2) / (-1,3)";

// The same only on top, for when everything else is right.
export const SWAP_ONE_PAIR =
  "/ (-3,0) / (0,3) / (0,-3) / (0,3) / (2,0) / (0,2) / (-2,0) / (4,0) / (0,-2) / (0,2) / (-1,4) / (0,-3) / (0,3)";

export const FIX_MIDDLE = "/ (6,0) / (6,0) / (6,0)";

const YELLOW_CORNERS = ["ULF", "URF", "URB", "ULB"];
const WHITE_CORNERS = ["DLF", "DRF", "DRB", "DLB"];
const YELLOW_EDGES = ["UF", "UR", "UB", "UL"];
const WHITE_EDGES = ["DF", "DR", "DB", "DL"];
const MIDDLE = [LEFT_MIDDLE, RIGHT_MIDDLE];

export const SQUARE1_CORNERS = [...YELLOW_CORNERS, ...WHITE_CORNERS];
export const SQUARE1_EDGES = [...YELLOW_EDGES, ...WHITE_EDGES];
export const ALL_SQUARE1_STICKERS = [
  ...SQUARE1_CORNERS,
  ...SQUARE1_EDGES,
  ...MIDDLE,
];

// Only the stickers above and below.
const flat = (names) => names.map((name) => `${name}:${name[0]}`);

const SHOWN_SHAPE = [...SQUARE1_CORNERS, ...MIDDLE];
const SHOWN_COLOURS = [
  ...flat(SQUARE1_CORNERS),
  ...flat(SQUARE1_EDGES),
  ...MIDDLE,
];
const SHOWN_PLACES = [...SQUARE1_CORNERS, ...flat(SQUARE1_EDGES), ...MIDDLE];

// Shapes: a text with C for each unit of a corner and e for an edge.

export const getShape = (layer) =>
  [...layer].map((code) => (isCorner(code) ? "C" : "e")).join("");

const STAR = "C".repeat(12);

const hasShapeOf = (layer, shape) => `${shape}${shape}`.includes(layer);
const isSquare = (layer) => hasShapeOf(getShape(layer), "eCCeCCeCCeCC");

export const isCubeShape = ({ top, bottom }) =>
  isSquare(top) && isSquare(bottom);

export const isStar = ({ top }) => getShape(top) === STAR;

const isWhite = (code) => getNameOfCode(code).startsWith("D");

const areAllWhite = (layer, isOfKind) =>
  [...layer].filter(isOfKind).every(isWhite);

const isEdge = (code) => !isCorner(code);

// Whether these pieces of a layer follow each other as in the solved one.
const areInOrder = (layer, solved, isOfKind) => {
  const read = (codes) => [...codes].filter(isOfKind).join("");
  const wanted = read(solved);
  return `${wanted}${wanted}`.includes(read(layer));
};

const whenCube = (isDone) => (view) => {
  const state = getState(view);
  return isCubeShape(state) && isDone(state);
};

const { top: TOP, bottom: BOTTOM } = SOLVED_STATE;

// Mixing: turns and algorithms that keep the stages before.

const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];

const QUARTERS = [0, 3, 6, -3];

const makeQuarterTurn = () =>
  writeLayerMove([pickRandom(QUARTERS), pickRandom(QUARTERS)]);

const joinAll = (parts) =>
  joinMoves(parts.join(" ").split(" ").filter(Boolean)).join(" ");

const mixWith = (count, algorithms) =>
  Array.from({ length: count }, () => [
    makeQuarterTurn(),
    pickRandom(algorithms),
  ]).flat();

const EDGES_ONLY = [SWAP_EDGES, SWAP_ONE_PAIR];
const CORNERS_AND_EDGES = [
  ...EDGES_ONLY,
  SWAP_UPPER_CORNERS,
  SWAP_LOWER_CORNERS,
];
const ALL_IN_CUBE_SHAPE = [
  ...CORNERS_AND_EDGES,
  CHANGE_ONE_EDGE,
  CHANGE_TWO_EDGES,
];

const mixCorners = () => [
  SMALL_TURN,
  ...mixWith(8, ["/"]),
  makeQuarterTurn(),
  SMALL_TURN_BACK,
];

export const invert = (algorithm) =>
  algorithm
    .split(" ")
    .reverse()
    .map((notation) =>
      notation === "/"
        ? "/"
        : writeLayerMove(
            notation
              .slice(1, -1)
              .split(",")
              .map((units) => -units)
          )
    )
    .join(" ");

const mixShape = () => {
  const { units, moves } = pickRandom(Object.values(SHAPE_CASES));
  // It has to start where / goes.
  const turns = findFreeTurns(
    units.replaceAll("CC", "AA").replace("AA", "BB"),
    false
  );
  return [
    ...mixWith(4, ALL_IN_CUBE_SHAPE),
    ...mixCorners(),
    invert(moves.join(" ")),
    writeLayerMove([0, pickRandom(turns)]),
  ];
};

// The algorithms of the faster way by the names of their cases, for the trainer.
export const SAME_COLOURS = { neighbours: CHANGE_TWO_NEIGHBOURS };
export const BOTH_CORNERS = {
  pairs: SWAP_BOTH_CORNERS,
  none: SWAP_ACROSS,
  noneOnTop: SWAP_NONE_ON_TOP,
  noneBelow: SWAP_NONE_BELOW,
};
export const BOTH_EDGES = {
  swap: SWAP_EDGES,
  opposite: SWAP_OPPOSITE_EDGES,
  three: MOVE_THREE_EDGES,
  last: SWAP_ONE_PAIR,
};

const finish = (stages) =>
  stages.map((stage) => ({
    ...stage,
    makeMix: () => joinAll(stage.makeMix()),
  }));

// Each one starts with the stages before it done. makeMix: moves that keep those.
export const SQUARE1_STAGES = finish([
  {
    id: "sq1Star",
    shown: SHOWN_SHAPE,
    // The star is gone again when the cube has its shape.
    isReached: (view) => isStar(getState(view)) || isCubeShape(getState(view)),
    makeMix: () => makeScramble().map(formatMove),
  },
  {
    id: "sq1Shape",
    shown: SHOWN_SHAPE,
    isReached: whenCube(() => true),
    makeMix: mixShape,
  },
  {
    id: "sq1Corners",
    shown: [...flat(SQUARE1_CORNERS), ...MIDDLE],
    isReached: whenCube(({ bottom }) => areAllWhite(bottom, isCorner)),
    makeMix: () => [...mixWith(3, ALL_IN_CUBE_SHAPE), ...mixCorners()],
  },
  {
    id: "sq1Edges",
    shown: SHOWN_COLOURS,
    isReached: whenCube(
      ({ bottom }) =>
        areAllWhite(bottom, isCorner) && areAllWhite(bottom, isEdge)
    ),
    makeMix: () => [...mixWith(6, ALL_IN_CUBE_SHAPE), makeQuarterTurn()],
  },
  {
    id: "sq1Places",
    sidesMatter: true,
    shown: SHOWN_PLACES,
    isReached: whenCube(
      ({ top, bottom }) =>
        areAllWhite(bottom, isEdge) &&
        areInOrder(top, TOP, isCorner) &&
        areInOrder(bottom, BOTTOM, isCorner)
    ),
    makeMix: () => [...mixWith(5, CORNERS_AND_EDGES), makeQuarterTurn()],
  },
  {
    id: "sq1Sides",
    sidesMatter: true,
    shown: ALL_SQUARE1_STICKERS,
    isReached: (view) => {
      const { top, bottom } = getState(view);
      return top === TOP && bottom === BOTTOM;
    },
    makeMix: () => [...mixWith(4, EDGES_ONLY), makeQuarterTurn()],
  },
  {
    id: "sq1Middle",
    shown: ALL_SQUARE1_STICKERS,
    isReached: (view) => {
      const { top, bottom, isFlipped } = getState(view);
      return top === TOP && bottom === BOTTOM && !isFlipped;
    },
    makeMix: () => [FIX_MIDDLE],
  },
]);

// The same goals, reached in another way.
const FAST_IDS = {
  sq1Edges: "sq1Colours",
  sq1Places: "sq1BothCorners",
  sq1Sides: "sq1BothEdges",
};

export const FAST_SQUARE1_STAGES = SQUARE1_STAGES.map((stage) =>
  FAST_IDS[stage.id] ? { ...stage, id: FAST_IDS[stage.id] } : stage
);
