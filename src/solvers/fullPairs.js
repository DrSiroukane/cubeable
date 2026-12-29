// The third extra level: all the 41 ways that one pair can be, when its place is in front
// on the right (full F2L). Each algorithm is split into parts.
//
// The corner is above its place before the moves, if it is on top. A case is named after
// what there is to see:
// - Both are on top: where white is, where the edge is, and whether the two show the same
//   colour on top. With white on top, the edge shows the colour of the side in front or of
//   the one on the right.
// - The corner is in its place: where white is, and which centre the edge matches.
// - The edge is in its place: where white is, and whether the edge is flipped.
// - Both are in: the same.
import { PAIR_INSERTS } from "./algorithms.js";

// They are taught in Level 2. There, the joined pairs do not have to be above their place.
export const BASIC_PAIRS = Object.fromEntries(
  Object.entries(PAIR_INSERTS).map(([name, moves]) => [name, [moves]])
);

// Most cases have a mirror image, which comes right after them.
export const PAIR_PACKS = {
  pairsApart: {
    rightLeftOther: ["U' R U R'", "U R U R'"],
    frontBackOther: ["U F' U' F", "U' F' U' F"],
    rightRightOther: ["U' R U' R'", "U R U R'"],
    frontFrontOther: ["U F' U F", "U' F' U' F"],
    rightFrontOther: ["U F' U2 F", "U' R U R'"],
    frontRightOther: ["U' R U2 R'", "U F' U' F"],
  },
  pairsAlike: {
    frontBackSame: ["U' R U R'", "U2 R U' R'"],
    rightLeftSame: ["U F' U' F", "U2 F' U F"],
    frontLeftSame: ["U' R U2 R'", "U2 R U' R'"],
    rightBackSame: ["U F' U2 F", "U2 F' U F"],
    frontFrontSame: ["F' U F", "U2 R U R'"],
    rightRightSame: ["R U' R'", "U2 F' U' F"],
  },
  pairsWhiteUp: {
    upRightFront: ["R U2 R'", "U' R U R'"],
    upFrontRight: ["F' U2 F", "U F' U' F"],
    upLeftFront: ["R U' R'", "U2 R U R'"],
    upBackRight: ["F' U F", "U2 F' U' F"],
  },
  pairsWhiteUpMore: {
    upBackFront: ["U R U2 R'", "U R U' R'"],
    upLeftRight: ["U' F' U2 F", "U' F' U F"],
    upRightRight: ["F U R U' R' F'", "R U' R'"],
    upFrontFront: ["U2 R2 U2", "R' U' R U'", "R2"],
  },
  pairsCornerIn: {
    belowCornerFront: ["U R U' R'", "U' F' U F"],
    belowCornerRight: ["U' F' U F", "U R U' R'"],
    frontCornerRight: ["R U' R'", "U R U' R'"],
    rightCornerFront: ["F' U F", "U' F' U F"],
    rightCornerRight: ["R U R'", "U' R U R'"],
    frontCornerFront: ["F' U' F", "U F' U' F"],
  },
  pairsEdgeIn: {
    rightEdgeSolved: ["U R U R'", "U2 R U R'"],
    frontEdgeSolved: ["U' R U' R'", "U2 R U' R'"],
    rightEdgeFlipped: ["U F' U' F", "U' R U R'"],
    frontEdgeFlipped: ["U' R U R'", "U F' U' F"],
    upEdgeFlipped: ["R U' R'", "F' U2 F"],
    upEdgeSolved: ["R2 U", "R2 U", "R2 U2 R2"],
  },
  pairsBothIn: {
    rightBothSolved: ["R U2", "R U R' U R", "U2 R2"],
    frontBothSolved: ["R2 U2", "R' U' R U' R'", "U2 R'"],
    rightBothFlipped: ["R U", "F R U R' U' F'", "R'"],
    frontBothFlipped: ["R", "F U R U' R' F'", "U' R'"],
    belowBothFlipped: ["R2 U2", "F R2 F'", "U2 R' U R'"],
  },
};

const joinParts = (cases) =>
  Object.fromEntries(
    Object.entries(cases).map(([name, parts]) => [name, parts.join(" ")])
  );

// Without those of Level 2.
export const FULL_PAIRS = joinParts(
  Object.assign({}, ...Object.values(PAIR_PACKS))
);

export const ALL_PAIRS = { ...joinParts(BASIC_PAIRS), ...FULL_PAIRS };

// What a name says, for the words. kind: what is where. white: where white is. edge: where
// the edge is, or the centre that it matches. isSame: whether both show the same colour on
// top. colour: with white on top, the side whose colour the edge shows there.
export const readPairName = (name) => {
  const [, white, place, rest] = name.match(
    /^([a-z]+)(Corner|Edge|Both|Front|Right|Back|Left)([A-Z][a-z]+)$/
  );
  const kind = { Corner: "cornerIn", Edge: "edgeIn", Both: "bothIn" }[place];
  if (kind === "cornerIn") return { kind, white, edge: rest.toLowerCase() };
  if (kind) return { kind, white, isFlipped: rest === "Flipped" };
  const edge = place.toLowerCase();
  return white === "up"
    ? { kind: "whiteUp", white, edge, colour: rest.toLowerCase() }
    : { kind: "onTop", white, edge, isSame: rest === "Same" };
};

const MIRROR = {
  ...{ R: "F'", "R'": "F", R2: "F2", U: "U'", "U'": "U" },
  ...{ F: "R'", "F'": "R", F2: "R2", U2: "U2" },
};

export const mirrorPair = (algorithm) =>
  algorithm
    .split(" ")
    .map((move) => MIRROR[move])
    .join(" ");

// Those that are the mirror image of the one before them.
export const MIRRORED_PAIRS = Object.values(PAIR_PACKS)
  .flatMap((pack) => Object.keys(pack))
  .filter(
    (name, index, names) =>
      index > 0 && FULL_PAIRS[name] === mirrorPair(FULL_PAIRS[names[index - 1]])
  );

// How the last three moves put the pair in: "joined" if it is joined before them, and
// "apart" if they join it.
export const findLastInsert = (algorithm) =>
  Object.entries({ joined: [0, 1], apart: [2, 3] }).find(([, indexes]) =>
    indexes.some((index) =>
      algorithm.endsWith(Object.values(PAIR_INSERTS)[index])
    )
  )?.[0];
