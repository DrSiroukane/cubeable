// A Megaminx with the same kind of pieces and moves as a cube, so that everything else can
// work with it: { id, faces, turn, accTransform3 }. It has 12 centres, 30 edges and 20
// corners.
//
// The moves are those of cubers: U, F, R and L as on a cube, BR and BL at the back, and
// the lower sides DR, DL, DBR, DBL, B and D. Each is a fifth of a turn, clockwise. R2 is two
// fifths, and R2' is that the other way.
// x, y and z turn the whole Megaminx like R, U and F.
// Only scrambles have R++ and D++, with -- for the other way: everything but the left side,
// or everything but the top, turns two fifths.
import {
  MINX_SIDES,
  NAMES_OF_SIDES,
  NEIGHBOURS,
  NUM_TURNS,
  combineTurns,
  getMatrix,
  getTurnAround,
  invertTurn,
  turnSide,
} from "./minxTurns.js";

// The id of the puzzle, where a cube has its size.
export const MEGAMINX = "megaminx";

// The names of pieces and places, in the order of stages.js.
export const sortSides = (sides) =>
  [...sides]
    .sort((one, other) => MINX_SIDES.indexOf(one) - MINX_SIDES.indexOf(other))
    .join("");

const takeNext = (ring, side) => ring[(ring.indexOf(side) + 1) % ring.length];

const findNames = (getName) => [
  ...new Set(
    MINX_SIDES.flatMap((side) =>
      NEIGHBOURS[side].map((other) => sortSides(getName(side, other)))
    )
  ),
];

export const MINX_CENTRES = MINX_SIDES;
export const MINX_EDGES = findNames((side, other) => [side, other]);
export const MINX_CORNERS = findNames((side, other) => [
  side,
  other,
  takeNext(NEIGHBOURS[side], other),
]);

const NAMES = [...MINX_CENTRES, ...MINX_EDGES, ...MINX_CORNERS];
const NUM_PIECES = NAMES.length;

const makePiece = (piece, turn) => ({
  ...piece,
  turn,
  accTransform3: getMatrix(turn),
});

const SOLVED_MINX = NAMES.map((name, id) =>
  makePiece(
    { id, faces: Object.fromEntries([...name].map((side) => [side, side])) },
    0
  )
);

export const getSolvedMinx = () => SOLVED_MINX;

export const isMinxPiece = (piece) => "turn" in piece;

export const isMinx = (cube) =>
  cube.length === NUM_PIECES && isMinxPiece(cube[0]);

// On which side each sticker of a piece is now: { U: "F", R: "L" }.
export const getMinxFaces = ({ faces, turn }) =>
  Object.fromEntries(
    Object.keys(faces).map((side) => [side, turnSide(turn, side)])
  );

const isInLayer = (side) => (faces) => faces.includes(side);

const VARIANTS = [
  { suffix: "", count: 1, opposite: "'", numTurns: 1 },
  { suffix: "2", count: 2, opposite: "2'", numTurns: 2 },
  { suffix: "2'", count: 3, opposite: "2", numTurns: 2 },
  { suffix: "'", count: 4, opposite: "", numTurns: 1 },
];

const SCRAMBLE_VARIANTS = [
  { suffix: "++", count: 2, opposite: "--", numTurns: 2 },
  { suffix: "--", count: 3, opposite: "++", numTurns: 2 },
];

// moves: whether a piece on these sides turns along.
const makeMoves = (name, side, moves, variants = VARIANTS) =>
  variants.map(({ suffix, count, opposite, numTurns }) => {
    const turn = getTurnAround(side, count);
    const isMoved = (piece) => moves(Object.values(getMinxFaces(piece)));
    return {
      id: `${name}${suffix}`,
      oppositeMoveId: `${name}${opposite}`,
      name,
      numTurns,
      turn,
      moves,
      rotationMatrix3: getMatrix(turn),
      findPieces: (minx) => minx.filter(isMoved),
      makeMove: (minx) =>
        minx.map((piece) =>
          isMoved(piece)
            ? makePiece(piece, combineTurns(piece.turn, turn))
            : piece
        ),
    };
  });

export const SIDES_OF_ROTATIONS = { x: "R", y: "U", z: "F" };

const MOVES = new Map(
  [
    ...MINX_SIDES.flatMap((side) =>
      makeMoves(NAMES_OF_SIDES[side], side, isInLayer(side))
    ),
    ...Object.entries(SIDES_OF_ROTATIONS).flatMap(([letter, side]) =>
      makeMoves(letter, side, () => true)
    ),
    ...makeMoves("R", "K", (faces) => !faces.includes("L"), SCRAMBLE_VARIANTS),
    ...makeMoves("D", "D", (faces) => !faces.includes("U"), SCRAMBLE_VARIANTS),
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

// Two turns of one side after each other are one, or none: "F F2" is "F2'".
export const mergeTurns = (algorithm) =>
  parseAlgorithm(algorithm)
    .reduce((merged, { id, name }) => {
      const last = merged.at(-1);
      if (last?.name !== name || /[+-]/.test(id))
        return [...merged, { id, name }];
      const getCount = (one) =>
        VARIANTS.find(({ suffix }) => suffix === one.slice(name.length)).count;
      const count = (getCount(last.id) + getCount(id)) % 5;
      const rest = merged.slice(0, -1);
      if (count === 0) return rest;
      const { suffix } = VARIANTS.find((variant) => variant.count === count);
      return [...rest, { id: `${name}${suffix}`, name }];
    }, [])
    .map(({ id }) => id)
    .join(" ");

// How many turns bring a layer back to where it was.
export const countTurnsAround = () => 5;

// Two fifths of a turn are made in two steps. This gives both, if the given turn is the
// first of them.
export const splitHalfTurn = (move, turn) => {
  const isDouble = /2'?$/.test(move.id);
  return isDouble && turn.id === move.id.replace("2", "") ? [turn, turn] : null;
};

export const makeCube = (algorithm) =>
  parseAlgorithm(algorithm).reduce(
    (minx, move) => move.makeMove(minx),
    SOLVED_MINX
  );

const NUM_LINES_OF_SCRAMBLE = 7;
const NUM_TURNS_OF_LINE = 10;

// Like the program of competitions: lines of R and D in turn, each with U at its end. That
// goes the way of the last D.
export const makeScramble = (random = Math.random) => {
  const notations = [];
  for (let line = 0; line < NUM_LINES_OF_SCRAMBLE; line++) {
    let isForwards;
    for (let count = 0; count < NUM_TURNS_OF_LINE; count++) {
      isForwards = random() < 0.5;
      notations.push(`${count % 2 ? "D" : "R"}${isForwards ? "++" : "--"}`);
    }
    notations.push(isForwards ? "U" : "U'");
  }
  return parseAlgorithm(notations.join(" "));
};

// The same moves on the result of viewStickers: { UF: { U: "U", F: "F" }, ... }.

const IS_MINX = Symbol("megaminx");

export const isMinxView = (view) => Boolean(view[IS_MINX]);

export const markAsMinx = (view) => ({ ...view, [IS_MINX]: true });

const makeView = (entries) => markAsMinx(Object.fromEntries(entries));

export const viewMinx = (minx) =>
  makeView(minx.map((piece) => [NAMES[piece.id], getMinxFaces(piece)]));

const turnView = (view, notation) => {
  const { moves, turn } = parseMove(notation);
  return makeView(
    Object.entries(view).map(([name, stickers]) => {
      if (!moves(Object.values(stickers))) return [name, stickers];
      return [
        name,
        Object.fromEntries(
          Object.entries(stickers).map(([letter, side]) => [
            letter,
            turnSide(turn, side),
          ])
        ),
      ];
    })
  );
};

export const turnMinx = (view, algorithm) =>
  algorithm.split(" ").filter(Boolean).reduce(turnView, view);

// The same view, but the sides are named after their centres. So it does not matter how the
// Megaminx is held.
export const nameAfterMinxCentres = (view) => {
  const centres = Object.fromEntries(
    MINX_CENTRES.map((side) => [view[side][side], side])
  );
  return makeView(
    Object.entries(view).map(([name, stickers]) => [
      name,
      Object.fromEntries(
        Object.entries(stickers).map(([letter, side]) => [
          letter,
          centres[side],
        ])
      ),
    ])
  );
};

// Every way to hold it, with the shortest moves for each: { "": 0, "y": 5, ... }.
const ROTATIONS = [...MOVES.keys()].filter((id) => /^[xyz]/.test(id));

const findHolds = () => {
  const holds = new Map([[0, ""]]);
  for (const [turn, moves] of holds) {
    if (holds.size === NUM_TURNS) break;
    // Two in a row around the same side would be one.
    ROTATIONS.filter((id) => id[0] !== moves.at(-1)?.[0]).forEach((id) => {
      const next = combineTurns(turn, MOVES.get(id).turn);
      if (!holds.has(next)) holds.set(next, `${moves} ${id}`.trim());
    });
  }
  return holds;
};

const HOLDS = findHolds();

export const MINX_HOLDS = [...HOLDS.values()];

// The moves that bring these two sides to those places: ("D", "H", "F", "R").
export const holdSides = (one, place, other, otherPlace) => {
  const found = [...HOLDS].find(
    ([turn]) =>
      turnSide(turn, one) === place && turnSide(turn, other) === otherPlace
  );
  if (!found) throw new Error(`${one} and ${other} are not like that`);
  return found[1];
};

// At competitions, white is on top and dark green in front for a scramble. In the lessons
// white is below.
export const TURN_TO_MIX = holdSides("D", "U", "B", "F");

// The turns that have a key. The other sides are at the back, and are hardly needed.
export const MINX_KEYS = [
  ...["U", "R", "F", "L", "DR", "DL", "BR", "BL"],
  ...["x", "y", "z"],
];

// Whether each colour is on only one side, however it is held. Nobody can see how a
// centre is turned.
export const isSolvedHoweverHeld = (minx) => {
  const [{ turn }] = minx.slice(-1);
  return minx.every(({ faces, turn: own }) =>
    Object.keys(faces).length === 1
      ? turnSide(own, Object.keys(faces)[0]) ===
        turnSide(turn, Object.keys(faces)[0])
      : own === turn
  );
};

// For how a piece has to be turned to go from one place to another.
export const undoTurn = invertTurn;
