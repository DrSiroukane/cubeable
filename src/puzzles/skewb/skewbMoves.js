// A Skewb with the same kind of pieces and moves as a cube, so that everything else can
// work with it: { id, x, y, z, faces, accTransform3 }. It has the corners and the centres
// of a cube, with the same colours and names, but it turns around its corners.
//
// The letters are those of competitions. They are for a Skewb that is held with a corner
// towards you, between the front, the right side and the top. That corner never moves.
// R, L, U and B each turn the half around another corner: on the right, on the left and
// on top as seen from there, and the one at the back, opposite of the corner in front.
// x, y and z turn the whole Skewb like a cube.
import { rotatePieces } from "../../logic/index.js";
import { identity, matrix } from "../../logic/matrices.js";

// The id of the puzzle, where a cube has its size.
export const SKEWB = "skewb";

export const SKEWB_CORNERS = {
  U: [-1, 1, -1],
  L: [-1, -1, 1],
  R: [1, -1, -1],
  B: [-1, -1, -1],
};

const CORNER_LETTERS = Object.keys(SKEWB_CORNERS);

const FACES = {
  up: { letter: "U", normal: [0, 1, 0] },
  down: { letter: "D", normal: [0, -1, 0] },
  left: { letter: "L", normal: [-1, 0, 0] },
  right: { letter: "R", normal: [1, 0, 0] },
  front: { letter: "F", normal: [0, 0, 1] },
  back: { letter: "B", normal: [0, 0, -1] },
};

const NORMALS = Object.fromEntries(
  Object.values(FACES).map(({ letter, normal }) => [letter, normal])
);

const FACE_LETTERS = Object.keys(NORMALS);

const DIRECTIONS = Object.fromEntries(
  Object.entries(NORMALS).map(([letter, normal]) => [normal.join(), letter])
);

const dot = (one, other) =>
  one.reduce((sum, value, index) => sum + value * other[index], 0);

const cross = ([a, b, c], [d, e, f]) => [
  b * f - c * e,
  c * d - a * f,
  a * e - b * d,
];

// A third of a turn around a corner, clockwise when looking at it from outside.
const turnAroundCorner = (corner) => (point) => {
  const along = dot(corner, point);
  const aside = cross(corner, point);
  return point.map(
    (value, index) => (-value + along * corner[index] - aside[index]) / 2 + 0
  );
};

// A quarter turn of everything, with 0 instead of -0.
const ROTATIONS = {
  x: ([x, y, z]) => [x, z, 0 - y],
  y: ([x, y, z]) => [0 - z, y, x],
  z: ([x, y, z]) => [y, 0 - x, z],
};

const SIGNS = [1, -1];
const CORNER_COORDS = SIGNS.flatMap((y) =>
  SIGNS.flatMap((z) => SIGNS.map((x) => [x, y, z]))
);
const ALL_COORDS = [...CORNER_COORDS, ...Object.values(NORMALS)];

const SOLVED_SKEWB = ALL_COORDS.map((coords, id) => {
  const [x, y, z] = coords;
  return {
    id,
    x,
    y,
    z,
    faces: Object.fromEntries(
      Object.entries(FACES)
        .filter(([, { normal }]) => dot(normal, coords) > 0)
        .map(([name, { letter }]) => [name, letter])
    ),
    accTransform3: identity(3),
  };
});

export const getSolvedSkewb = () => SOLVED_SKEWB;

const repeatTurn = (turnPoint, count) => (point) =>
  Array(count)
    .fill(turnPoint)
    .reduce((moved, turn) => turn(moved), point);

const AXES = [NORMALS.R, NORMALS.U, NORMALS.F];

const makeMove = (letter, turnPoint, coordsList, variants) =>
  variants.map(({ suffix, count, opposite, numTurns = 1 }) => {
    const rows = AXES.map(repeatTurn(turnPoint, count));
    const rotationMatrix3 = matrix(rows);
    return {
      id: `${letter}${suffix}`,
      oppositeMoveId: `${letter}${opposite}`,
      makeMove: rotatePieces(coordsList, rotationMatrix3),
      rotationMatrix3,
      coordsList,
      numTurns,
      turnFace: Object.fromEntries(
        FACE_LETTERS.map((face) => [
          face,
          DIRECTIONS[repeatTurn(turnPoint, count)(NORMALS[face]).join()],
        ])
      ),
    };
  });

const CORNER_VARIANTS = [
  { suffix: "", count: 1, opposite: "'" },
  { suffix: "'", count: 2, opposite: "" },
];
const WHOLE_VARIANTS = [
  { suffix: "", count: 1, opposite: "'" },
  { suffix: "2", count: 2, opposite: "2", numTurns: 2 },
  { suffix: "'", count: 3, opposite: "" },
];

const isInHalf = (letter) => (coords) => dot(SKEWB_CORNERS[letter], coords) > 0;

const MOVES = new Map(
  [
    ...CORNER_LETTERS.flatMap((letter) =>
      makeMove(
        letter,
        turnAroundCorner(SKEWB_CORNERS[letter]),
        ALL_COORDS.filter(isInHalf(letter)),
        CORNER_VARIANTS
      )
    ),
    ...Object.entries(ROTATIONS).flatMap(([letter, turnPoint]) =>
      makeMove(letter, turnPoint, ALL_COORDS, WHOLE_VARIANTS)
    ),
  ].map((move) => [move.id, move])
);

export const isMove = (notation) => MOVES.has(notation);

export const parseMove = (notation) => {
  if (!isMove(notation)) throw new Error(`Invalid move: ${notation}`);
  return MOVES.get(notation);
};

export const parseAlgorithm = (algorithm) =>
  algorithm.trim().split(/\s+/).filter(Boolean).map(parseMove);

export const formatMove = ({ id }) => id;

export const getOppositeMove = ({ oppositeMoveId }) =>
  MOVES.get(oppositeMoveId);

export const invertAlgorithm = (algorithm) =>
  parseAlgorithm(algorithm)
    .reverse()
    .map(({ oppositeMoveId }) => oppositeMoveId)
    .join(" ");

// How many turns bring a layer back to where it was.
export const countTurnsAround = (letter) => (letter in ROTATIONS ? 4 : 3);

// Only the whole Skewb makes half turns. This gives the two turns in one, if the given
// one is the first.
export const splitHalfTurn = (halfTurn, turn) =>
  halfTurn.id === `${turn.id[0]}2` && !turn.id.endsWith("2")
    ? [turn, turn]
    : null;

export const makeCube = (algorithm) =>
  parseAlgorithm(algorithm).reduce(
    (skewb, move) => move.makeMove(skewb),
    SOLVED_SKEWB
  );

const NUM_TURNS_OF_SCRAMBLE = 25;

// Never the same corner twice in a row.
export const makeScramble = (random = Math.random) => {
  const pick = (list) => list[Math.floor(random() * list.length)];
  const notations = [];
  let last = null;
  for (let count = 0; count < NUM_TURNS_OF_SCRAMBLE; count++) {
    last = pick(CORNER_LETTERS.filter((letter) => letter !== last));
    notations.push(`${last}${pick(["", "'"])}`);
  }
  return parseAlgorithm(notations.join(" "));
};

// The same moves on the result of viewStickers: { DF: { D: "D", F: "F" }, ... }.

const NUM_PIECES = SOLVED_SKEWB.length;

// The solvers of a 2x2 also only look at corners and centres. So a Skewb has a sign that
// it is one, which is not in the way of the names.
const IS_SKEWB = Symbol("skewb");

export const markAsSkewb = (view) => ({ ...view, [IS_SKEWB]: true });

export const isSkewbView = (view) => Boolean(view[IS_SKEWB]);

// The same for the pieces. Those of a cube have a name for each side, also inside.
export const isSkewb = (cube) =>
  cube.length === NUM_PIECES &&
  cube.some(({ faces }) => Object.keys(faces).length === 1);

const mapPieces = (view, change) =>
  markAsSkewb(
    Object.fromEntries(
      Object.entries(view).map(([name, stickers]) => [name, change(stickers)])
    )
  );

// The faces of a piece say where it is.
const isPieceInHalf = (letter, faces) =>
  faces.reduce(
    (sum, face) => sum + dot(SKEWB_CORNERS[letter], NORMALS[face]),
    0
  ) > 0;

const renameFaces = (stickers, names) =>
  Object.fromEntries(
    Object.entries(stickers).map(([colour, face]) => [colour, names[face]])
  );

const turnView = (view, notation) => {
  const { turnFace } = parseMove(notation);
  const [letter] = notation;
  return mapPieces(view, (stickers) =>
    letter in ROTATIONS || isPieceInHalf(letter, Object.values(stickers))
      ? renameFaces(stickers, turnFace)
      : stickers
  );
};

export const turnSkewb = (view, algorithm) =>
  algorithm.split(" ").filter(Boolean).reduce(turnView, view);

// Every way to hold a Skewb.
export const SKEWB_HOLDS = ["", "x", "x'", "x2", "z", "z'"].flatMap((first) =>
  ["", "y", "y'", "y2"].map((second) => `${first} ${second}`.trim())
);

const RENAMINGS = SKEWB_HOLDS.map((hold) =>
  parseAlgorithm(hold).reduce(
    (names, { turnFace }) =>
      Object.fromEntries(
        FACE_LETTERS.map((face) => [face, turnFace[names[face]]])
      ),
    Object.fromEntries(FACE_LETTERS.map((face) => [face, face]))
  )
);

const sort = (faces) => [...faces].sort().join("");

const renameAll = (view, names) => {
  const colours = Object.fromEntries(
    Object.entries(names).map(([colour, face]) => [face, colour])
  );
  return mapPieces(view, (stickers) => renameFaces(stickers, colours));
};

// The four corners that are not next to each other always keep their places among
// themselves, like the centres of a cube. So two of them say how all four are held.
const FIXED_CORNERS = ["DLF", "DRB"];

// The same view, but the faces are named after the colours that belong there. So it does
// not matter how the Skewb is held.
export const nameAfterCorners = (view) => {
  const places = FIXED_CORNERS.map((name) => sort(Object.values(view[name])));
  const names = RENAMINGS.find((renaming) =>
    FIXED_CORNERS.every(
      (name, index) =>
        sort([...name].map((face) => renaming[face])) === places[index]
    )
  );
  return renameAll(view, names);
};

// The same, but as if this corner were right.
export const nameAfterCorner = (view, name) =>
  renameAll(
    view,
    RENAMINGS.find((renaming) =>
      [...name].every((face) => renaming[face] === view[name][face])
    )
  );

// Whether each colour is on only one side, however the Skewb is held.
export const isSolvedHoweverHeld = (skewb) => {
  const directions = {};
  return skewb.every(({ faces, accTransform3 }) => {
    const rows = accTransform3.toArray();
    return Object.entries(faces).every(([name, colour]) => {
      const { normal } = FACES[name];
      const direction = [0, 1, 2]
        .map((column) =>
          dot(
            normal,
            rows.map((row) => row[column])
          )
        )
        .map((value) => value + 0)
        .join();
      directions[colour] ??= direction;
      return directions[colour] === direction;
    });
  });
};
