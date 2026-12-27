// The stages of the way for beginners and of the faster one, with white below and yellow on
// top. Pieces are named after their colours, with the letters of the faces in the order of stages.js.

// A white corner goes into the gap in front, by where its white sticker is: in front, on
// the right, on the left or at the back.
export const PUT = {
  front: "R U' R'",
  right: "L' U L",
  left: "L' U' L",
  back: "R U R'",
};

// The first white corner comes below at the back, by where its white sticker is: on top at
// the left with white in front, or on top at the right with white on the right.
export const FIRST = { front: "U", right: "U'" };

// Four moves, half a turn of the whole Skewb like a wheel, and the same moves backwards.
export const CORNER_START = "L R' L' R";
export const CORNER_END = "R' L R L'";
export const CENTRE_START = "L R L' R'";
export const CENTRE_END = "R L R' L'";
export const TURN_CORNERS = `${CORNER_START} z2 ${CORNER_END}`;
export const MOVE_CENTRES = `${CENTRE_START} z2 ${CENTRE_END}`;

// The faster way. White stays below, or comes back there with the last turn of the whole
// Skewb: these four moves turn all four yellow corners, or have to be done twice.
export const TWIST = "R U' R' B";
export const LAST_CORNERS = {
  four: `${TWIST} x`,
  two: `${TWIST} x ${TWIST} x`,
};

// Then the last five centres. Three wrong ones in a row are done with the moves from above,
// held with the middle one in front. Or two pairs change places: with the right one in
// front, or on the right.
export const SWAP_FRONT = ["R U L", "U'", "L' U' R'", "U"];
export const SWAP_RIGHT = ["L' U' R'", "U", "R U L", "U'"];
export const LAST_CENTRES = {
  overTop: `x' ${MOVE_CENTRES}`,
  aroundRight: `z ${MOVE_CENTRES}`,
  aroundLeft: `z' ${MOVE_CENTRES}`,
  swapFront: SWAP_FRONT.join(" "),
  swapRight: SWAP_RIGHT.join(" "),
};

// How the solved Skewb is held after each of them, so that it starts with white below and
// green in front.
export const LAST_ENDS = {
  four: "y'",
  two: "y2",
  overTop: "x' z2",
  aroundRight: "z'",
  aroundLeft: "z",
  swapFront: "",
  swapRight: "",
};

export const WHITE_SKEWB_CORNERS = ["DLF", "DRF", "DRB", "DLB"];
export const YELLOW_SKEWB_CORNERS = ["ULF", "URF", "URB", "ULB"];
export const SIDE_CENTRES = ["L", "R", "F", "B"];
export const SKEWB_CORNER_NAMES = [
  ...WHITE_SKEWB_CORNERS,
  ...YELLOW_SKEWB_CORNERS,
];
export const SKEWB_CENTRES = ["U", "D", ...SIDE_CENTRES];
export const ALL_SKEWB_STICKERS = [...SKEWB_CORNER_NAMES, ...SKEWB_CENTRES];

export const WHITE_SIDE = ["D", ...WHITE_SKEWB_CORNERS];
const LAYER_AND_CORNERS = ["D", ...SKEWB_CORNER_NAMES];

export const isRight = (view) => (name) =>
  Object.entries(view[name]).every(([colour, face]) => colour === face);

// White corners whose white sticker is on the same side as the white centre.
export const findBesideWhite = (view) =>
  WHITE_SKEWB_CORNERS.filter((name) => view[name].D === view.D.D);

const areDone = (names) => (view) => names.every(isRight(view));

// One white corner stays, at the back on the left.
const fromThreeSides = (algorithms) =>
  algorithms.flatMap((algorithm) => [
    algorithm,
    `y ${algorithm} y'`,
    `y' ${algorithm} y`,
  ]);

const ALL_TURNS = [..."ULRB"].flatMap((letter) => [letter, `${letter}'`]);

// With yellow in front and white at the back, and the way back from there.
const fromYellow = (algorithm) =>
  ["", "z", "z'", "z2"].map((turn) => {
    const back = { "": "", z: "z'", "z'": "z", z2: "z2" }[turn];
    return ["x'", turn, algorithm, "z2", back, "x"].filter(Boolean).join(" ");
  });

// With yellow on the right and white on the left.
const fromSide = (algorithm) =>
  ["", "x", "x'", "x2"].map((turn) => {
    const back = { "": "", x: "x'", "x'": "x", x2: "x2" }[turn];
    return ["z", turn, algorithm, "z2", back, "z'"].filter(Boolean).join(" ");
  });

// Each one starts with the stages before it done. The mixers keep those.
export const SKEWB_STAGES = [
  {
    id: "skewbStart",
    shown: WHITE_SIDE,
    isReached: (view) => findBesideWhite(view).length > 0,
    mixers: ALL_TURNS,
  },
  {
    id: "skewbLayer",
    isBelow: true,
    shown: WHITE_SIDE,
    isReached: areDone(WHITE_SIDE),
    mixers: fromThreeSides(Object.values(PUT)),
  },
  {
    id: "skewbCorners",
    shown: LAYER_AND_CORNERS,
    isReached: areDone(LAYER_AND_CORNERS),
    mixers: [...fromYellow(TURN_CORNERS), ...fromYellow(MOVE_CENTRES)],
  },
  {
    id: "skewbTop",
    shown: [...LAYER_AND_CORNERS, "U"],
    isReached: areDone([...LAYER_AND_CORNERS, "U"]),
    mixers: [...fromYellow(MOVE_CENTRES), ...fromSide(MOVE_CENTRES)],
  },
  {
    id: "skewbSides",
    sidesMatter: true,
    shown: ALL_SKEWB_STICKERS,
    isReached: areDone(ALL_SKEWB_STICKERS),
    mixers: fromSide(MOVE_CENTRES),
  },
];

// After R U' R' B x, one more turn on the table has the white side as it was.
const TWIST_MIXERS = ["", "y", "y'", "y2"].map((hold) =>
  [hold, LAST_CORNERS.four, "y", { y: "y'", "y'": "y" }[hold] ?? hold]
    .filter(Boolean)
    .join(" ")
);

// The same start. Then all the yellow corners at once, and all five centres.
export const FAST_SKEWB_STAGES = [
  ...SKEWB_STAGES.slice(0, 2),
  {
    id: "skewbTwist",
    shown: LAYER_AND_CORNERS,
    isReached: areDone(LAYER_AND_CORNERS),
    mixers: [...TWIST_MIXERS, ...fromYellow(MOVE_CENTRES)],
  },
  {
    id: "skewbFive",
    sidesMatter: true,
    shown: ALL_SKEWB_STICKERS,
    isReached: areDone(ALL_SKEWB_STICKERS),
    mixers: [...fromYellow(MOVE_CENTRES), ...fromSide(MOVE_CENTRES)],
  },
];
