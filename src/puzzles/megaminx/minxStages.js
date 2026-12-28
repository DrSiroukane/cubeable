// The stages of the way for beginners, with white below and grey on top all the time. Pieces
// are named after their colours, with the letters of minxTurns.js: "DH" is the edge between
// the white side and the lower one in front on the right.
import {
  MINX_CENTRES,
  MINX_CORNERS,
  MINX_EDGES,
  sortSides,
} from "./minxMoves.js";

// Around the middle, from the front to the right: the upper sides, and the lower ones. Each
// lower side is between two upper ones.
export const UPPER_SIDES = ["F", "R", "C", "G", "L"];
export const LOWER_SIDES = ["H", "K", "B", "N", "J"];

const hasOnly = (sides) => (name) =>
  [...name].every((side) => sides.includes(side));

const has = (side) => (name) => name.includes(side);

// A white corner goes into the gap below, in front, by where its white sticker is: on the
// right, on the left or in front. On a cube, the same moves are R U R' and F' U' F.
export const PUT_CORNER = {
  right: "DR F DR'",
  left: "DL' F' DL",
  front: "DR F2 DR' F' DR F DR'",
};

// An edge goes into the gap above it, by where it comes from. On a cube, these are the moves
// for the middle layer.
export const PUT_EDGE = {
  left: "F DR F' DR' F' DL' F DL",
  right: "F' DL' F DL F DR F' DR'",
};

// The same ones at the height where a cube has them, with the side on top.
export const UPPER_CORNER = {
  right: "R U R'",
  front: "F' U' F",
  top: "R U2 R' U' R U R'",
};

export const UPPER_EDGE = {
  front: "U R U' R' U' F' U F",
  top: "U' F' U F U R U' R'",
};

// On the lower half of the side in front, the gap first comes to where the moves above can
// fill it.
export const SIDE_CORNER = {
  right: "F' R U R' F",
  front: "F2' U' F2",
};

export const SIDE_EDGE = {
  front: "F' U R U' R' U' F' U F2",
  top: "F' U' F' U F U R U' R' F",
};

// The last layer. First the grey star: two wrong edges with a right one between them, or
// two beside each other.
export const TOP_STAR = {
  apart: "F R U R' U' F'",
  beside: "F U R U' R' F'",
};
export const MOVE_TOP_EDGES = "R U R' U R U2' R'";
export const MOVE_TOP_CORNERS = "U' R' U L U' R U L'";
export const TWIST_CORNER = "R' DR' R DR";

export const WHITE_STAR = MINX_EDGES.filter(has("D"));
export const WHITE_MINX_CORNERS = MINX_CORNERS.filter(has("D"));
export const LOWER_EDGES = MINX_EDGES.filter(hasOnly(LOWER_SIDES));
// Between an upper side and the lower ones: two edges and the corner between them.
export const getPiecesOfSide = (side) => {
  const edges = MINX_EDGES.filter(has(side)).filter((name) =>
    [...name].some((other) => LOWER_SIDES.includes(other))
  );
  const corner = MINX_CORNERS.filter(has(side)).filter(
    (name) =>
      [...name].filter((other) => LOWER_SIDES.includes(other)).length > 1
  );
  return [...edges, ...corner];
};
export const PIECES_OF_SIDES = UPPER_SIDES.flatMap(getPiecesOfSide);
export const UPPER_CORNERS = MINX_CORNERS.filter(
  (name) =>
    [...name].filter((side) => UPPER_SIDES.includes(side)).length === 2 &&
    !name.includes("U")
);
export const UPPER_EDGES = MINX_EDGES.filter(hasOnly(UPPER_SIDES));
export const TOP_EDGES = MINX_EDGES.filter(has("U"));
export const TOP_CORNERS = MINX_CORNERS.filter(has("U"));

const SHOWN_STAR = [...MINX_CENTRES, ...WHITE_STAR];
const SHOWN_WHITE = [...SHOWN_STAR, ...WHITE_MINX_CORNERS];
const SHOWN_LOWER = [...SHOWN_WHITE, ...LOWER_EDGES];
const SHOWN_SIDES = [...SHOWN_LOWER, ...PIECES_OF_SIDES];
const SHOWN_UPPER_CORNERS = [...SHOWN_SIDES, ...UPPER_CORNERS];
export const SHOWN_BELOW_TOP = [...SHOWN_UPPER_CORNERS, ...UPPER_EDGES];
const SHOWN_TOP_STAR = [
  ...SHOWN_BELOW_TOP,
  ...TOP_EDGES.map((name) => `${name}:U`),
];
const SHOWN_TOP_EDGES = [...SHOWN_BELOW_TOP, ...TOP_EDGES];
export const ALL_MINX_STICKERS = [...SHOWN_TOP_EDGES, ...TOP_CORNERS];

const areRight = (stickers) => {
  const entries = stickers.map((entry) => {
    const [name, letters = name] = entry.split(":");
    return [name, [...letters]];
  });
  return (view) =>
    entries.every(([name, letters]) =>
      letters.every((letter) => view[name][letter] === letter)
    );
};

const arePlaced = (names) => (view) =>
  names.every((name) => sortSides(Object.values(view[name])) === name);

const HOLDS_AND_BACK = [
  ["y", "y'"],
  ["y2", "y2'"],
  ["y2'", "y2"],
  ["y'", "y"],
];

// From each of the five sides.
export const fromFiveSides = (algorithms) =>
  algorithms.flatMap((algorithm) => [
    algorithm,
    ...HOLDS_AND_BACK.map(([hold, back]) => `${hold} ${algorithm} ${back}`),
  ]);

const VARIANTS = ["", "2", "2'", "'"];
const TOP_TURNS = VARIANTS.map((suffix) => `U${suffix}`);
const UPPER_TURNS = [...TOP_TURNS, ...fromFiveSides(["F", "F2", "F'"])];

// Each one starts with the stages before it done. The mixers keep those.
export const MEGAMINX_STAGES = [
  {
    id: "minxStar",
    isBelow: true,
    shown: SHOWN_STAR,
    isReached: areRight(SHOWN_STAR),
    mixers: [...UPPER_TURNS, ...fromFiveSides(["DR", "DR2", "DR'"]), "D", "D'"],
  },
  {
    id: "minxCorners",
    isBelow: true,
    shown: SHOWN_WHITE,
    isReached: areRight(SHOWN_WHITE),
    mixers: [...UPPER_TURNS, ...fromFiveSides(Object.values(PUT_CORNER))],
  },
  {
    id: "minxEdges",
    isBelow: true,
    shown: SHOWN_LOWER,
    isReached: areRight(SHOWN_LOWER),
    mixers: [...UPPER_TURNS, ...fromFiveSides(Object.values(PUT_EDGE))],
  },
  {
    id: "minxSides",
    shown: SHOWN_SIDES,
    isReached: areRight(SHOWN_SIDES),
    mixers: UPPER_TURNS,
  },
  {
    id: "minxUpper",
    shown: SHOWN_UPPER_CORNERS,
    isReached: areRight(SHOWN_UPPER_CORNERS),
    mixers: [...TOP_TURNS, ...fromFiveSides(Object.values(UPPER_CORNER))],
  },
  {
    id: "minxRing",
    shown: SHOWN_BELOW_TOP,
    isReached: areRight(SHOWN_BELOW_TOP),
    mixers: [...TOP_TURNS, ...fromFiveSides(Object.values(UPPER_EDGE))],
  },
  {
    id: "minxTopStar",
    shown: SHOWN_TOP_STAR,
    isReached: areRight(SHOWN_TOP_STAR),
    mixers: [
      ...TOP_TURNS,
      ...fromFiveSides([...Object.values(TOP_STAR), MOVE_TOP_EDGES]),
    ],
  },
  {
    id: "minxTopEdges",
    sidesMatter: true,
    shown: SHOWN_TOP_EDGES,
    isReached: areRight(SHOWN_TOP_EDGES),
    mixers: [
      ...TOP_TURNS,
      ...fromFiveSides([MOVE_TOP_EDGES, MOVE_TOP_CORNERS]),
    ],
  },
  {
    id: "minxTopCorners",
    sidesMatter: true,
    shown: ALL_MINX_STICKERS,
    isReached: (view) =>
      areRight(SHOWN_TOP_EDGES)(view) && arePlaced(TOP_CORNERS)(view),
    mixers: fromFiveSides([MOVE_TOP_CORNERS]),
  },
  {
    id: "minxTwist",
    sidesMatter: true,
    shown: ALL_MINX_STICKERS,
    isReached: areRight(ALL_MINX_STICKERS),
    mixers: fromFiveSides(
      ["U", "U2"].map((turn) => {
        const twice = `${TWIST_CORNER} ${TWIST_CORNER}`;
        return `${twice} ${turn} ${twice} ${twice} ${turn}'`;
      })
    ),
  },
];

// The faster way. A corner and the edge beside it go into their gap together: the gap opens,
// they come over it, and it closes.

// All the grey stickers of the corners come on top at once. The names say how many corners
// are wrong.
export const GREY_FACE = {
  two1: "R U2' R' U' R U2' R'",
  two2: "R' U2 R2 U2 R2' U R2 U2 R'",
  two3: "R U R' U R U R' U2' R U' R'",
  two4: "R U R U2 R' U' R U' R' U' R'",
  three1: "R U R' U R U2' R'",
  three2: "R' U' R U' R' U2 R",
  three3: "R U2 R' U' R U' R'",
  three4: "R' U2' R U R' U R",
  four1: "R U R' U R U R' U' R U2' R'",
  four2: "R U R' U R U' R' U R U2' R'",
  four3: "R' U2' R2 U R2' U R2 U2' R'",
  four4: "R U2 R2' U' R2 U' R2' U2 R",
  four5: "R U2 R' U' R U R' U' R U' R'",
  four6: "R U2' R' U2' R U2 R' U2' R U' R'",
  five1: "R U2 R' U' R U2 R' U2' R U' R'",
  five2: "R U R' U2 R U2' R' U R U2' R'",
};

// Then the corners change places, and at last the edges. The last turn brings the corners back.
export const LAST_MINX_CORNERS = {
  short: "R2 U2' R2' U' R2 U2' R2'",
  long: "R U2' R U2 R' U R U2 R' U2' R'",
};

export const LAST_MINX_EDGES = {
  one: "R U R' U R' U' R2 U' R' U R' U R U2'",
  two: "R' U' R U' R U R2' U R U' R U' R' U2",
  three: "R U2 R' U R U2 R2' U2 R U R' U2 R U2",
  four: "R' U2' R U' R' U2' R2 U2' R' U' R U2' R' U2'",
};

const SHOWN_GREY = [
  ...SHOWN_TOP_STAR,
  ...TOP_CORNERS.map((name) => `${name}:U`),
];

const SHOWN_LAST_CORNERS = [...SHOWN_TOP_STAR, ...TOP_CORNERS];

const getStage = (id) => MEGAMINX_STAGES.find((stage) => stage.id === id);

export const FAST_MEGAMINX_STAGES = [
  getStage("minxStar"),
  {
    ...getStage("minxEdges"),
    id: "minxPairs",
    mixers: getStage("minxCorners").mixers,
  },
  { ...getStage("minxSides"), id: "minxSidePairs" },
  {
    ...getStage("minxRing"),
    id: "minxUpperPairs",
    mixers: getStage("minxUpper").mixers,
  },
  getStage("minxTopStar"),
  {
    id: "minxFace",
    sidesMatter: true,
    shown: SHOWN_GREY,
    isReached: areRight(SHOWN_GREY),
    mixers: [...TOP_TURNS, ...fromFiveSides(Object.values(GREY_FACE))],
  },
  {
    id: "minxLastCorners",
    sidesMatter: true,
    shown: SHOWN_LAST_CORNERS,
    isReached: areRight(SHOWN_LAST_CORNERS),
    mixers: [...TOP_TURNS, ...fromFiveSides(Object.values(LAST_MINX_CORNERS))],
  },
  {
    id: "minxLastEdges",
    sidesMatter: true,
    shown: ALL_MINX_STICKERS,
    isReached: areRight(ALL_MINX_STICKERS),
    mixers: fromFiveSides(Object.values(LAST_MINX_EDGES)),
  },
];
