// The twelve sides of a Megaminx, and the 60 ways to turn a body with twelve sides so that
// it looks the same. Each piece only has the number of one of them, which says how it was
// turned from its solved place. So nothing is ever rounded, however many moves there are.
import { matrix } from "../../logic/matrices.js";

// A letter for each side, as the names of the pieces have one letter for each colour. Moves
// have the names of cubers instead: C is written BR, the side at the back on the right.
export const NAMES_OF_SIDES = {
  U: "U",
  D: "D",
  L: "L",
  R: "R",
  F: "F",
  B: "B",
  C: "BR",
  G: "BL",
  H: "DR",
  J: "DL",
  K: "DBR",
  N: "DBL",
};

export const MINX_SIDES = Object.keys(NAMES_OF_SIDES);

export const OPPOSITE_SIDES = {
  U: "D",
  D: "U",
  F: "B",
  B: "F",
  R: "N",
  N: "R",
  L: "K",
  K: "L",
  C: "J",
  J: "C",
  G: "H",
  H: "G",
};

// Five sides are around the top, and the five others are between them, around the bottom.
// From the front to the right, in degrees.
const UPPER_ANGLES = { F: 0, R: 72, C: 144, G: 216, L: 288 };
const LOWER_ANGLES = { H: 36, K: 108, B: 180, N: 252, J: 324 };

const HEIGHT = 1 / Math.sqrt(5);

const makeRing = (angles, height) =>
  Object.fromEntries(
    Object.entries(angles).map(([side, degrees]) => {
      const angle = (degrees * Math.PI) / 180;
      return [
        side,
        [2 * HEIGHT * Math.sin(angle), height, 2 * HEIGHT * Math.cos(angle)],
      ];
    })
  );

// The direction in which each side looks: x to the right, y up and z to the front.
export const MINX_NORMALS = {
  U: [0, 1, 0],
  D: [0, -1, 0],
  ...makeRing(UPPER_ANGLES, HEIGHT),
  ...makeRing(LOWER_ANGLES, -HEIGHT),
};

const dot = (one, other) =>
  one.reduce((sum, value, index) => sum + value * other[index], 0);

const cross = ([a, b, c], [d, e, f]) => [
  b * f - c * e,
  c * d - a * f,
  a * e - b * d,
];

const areNeighbours = (side, other) =>
  side !== other && dot(MINX_NORMALS[side], MINX_NORMALS[other]) > 0.4;

// The sides around each one, clockwise for who looks at it from outside.
export const NEIGHBOURS = Object.fromEntries(
  MINX_SIDES.map((side) => {
    const normal = MINX_NORMALS[side];
    const around = MINX_SIDES.filter((other) => areNeighbours(side, other));
    const right = cross(MINX_NORMALS[around[0]], normal);
    const up = cross(normal, right);
    const getAngle = (other) =>
      Math.atan2(dot(MINX_NORMALS[other], right), dot(MINX_NORMALS[other], up));
    return [side, around.sort((one, other) => getAngle(one) - getAngle(other))];
  })
);

// Where each side goes when everything turns once around this one, clockwise.
const turnAround = (side) => {
  const takeNext = (ring) =>
    ring.map((one, index) => [one, ring[(index + 1) % ring.length]]);
  // The ring behind it is seen from the other end.
  const behind = [...NEIGHBOURS[OPPOSITE_SIDES[side]]].reverse();
  const goals = Object.fromEntries([
    [side, side],
    [OPPOSITE_SIDES[side], OPPOSITE_SIDES[side]],
    ...takeNext(NEIGHBOURS[side]),
    ...takeNext(behind),
  ]);
  return MINX_SIDES.map((one) => goals[one]).join("");
};

const indexOf = Object.fromEntries(
  MINX_SIDES.map((side, index) => [side, index])
);

// First one and then the other. Each is written as the letters where the sides go.
const combine = (one, other) =>
  [...one].map((side) => other[indexOf[side]]).join("");

// Number 0 leaves everything where it is.
const TURNS = [MINX_SIDES.join("")];
const FIFTHS = Object.fromEntries(
  MINX_SIDES.map((side) => [side, turnAround(side)])
);
for (const turn of TURNS) {
  Object.values(FIFTHS).forEach((fifth) => {
    const next = combine(turn, fifth);
    if (!TURNS.includes(next)) TURNS.push(next);
  });
}

export const NUM_TURNS = TURNS.length;

const NUMBERS = new Map(TURNS.map((turn, index) => [turn, index]));

const COMBINED = TURNS.map((one) =>
  TURNS.map((other) => NUMBERS.get(combine(one, other)))
);

// The number of both, one after the other.
export const combineTurns = (one, other) => COMBINED[one][other];

export const invertTurn = (turn) => COMBINED[turn].indexOf(0);

// Where a side goes.
export const turnSide = (turn, side) => TURNS[turn][indexOf[side]];

// count: how many fifths of a turn, clockwise.
export const getTurnAround = (side, count) =>
  Array(count).fill(NUMBERS.get(FIFTHS[side])).reduce(combineTurns, 0);

// As a matrix, for the 3D app. Its rows are where the right, the top and the front go.
const BASIS = ["U", "F", "R"];

const invert3 = ([a, b, c]) => {
  const size = dot(a, cross(b, c));
  const columns = [cross(b, c), cross(c, a), cross(a, b)];
  return [0, 1, 2].map((row) => columns.map((column) => column[row] / size));
};

const INVERSE_OF_BASIS = invert3(BASIS.map((side) => MINX_NORMALS[side]));

const MATRICES = TURNS.map((_, turn) => {
  const goals = BASIS.map((side) => MINX_NORMALS[turnSide(turn, side)]);
  return matrix(
    INVERSE_OF_BASIS.map((row) =>
      [0, 1, 2].map((column) =>
        row.reduce((sum, value, index) => sum + value * goals[index][column], 0)
      )
    )
  );
});

export const getMatrix = (turn) => MATRICES[turn];
