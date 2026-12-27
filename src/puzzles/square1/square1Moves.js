// A Square-1 with the same kind of pieces and moves as a cube, so that everything else can
// work with it. It has an upper and a lower layer of 12 units, each as wide as an edge. A
// corner is twice as wide. The middle layer has two halves, and the left one never moves.
//
// The moves are those of competitions: (x,y) turns the upper layer x units and the lower
// one y units, each clockwise for who looks straight at it. / turns the right half, half a
// turn. That only goes when no corner is in the way.
import { matrix } from "../../logic/matrices.js";

// The id of the puzzle, where a cube has its size.
export const SQUARE1 = "square1";

export const UNITS = 12;
const HALF = UNITS / 2;
const DEGREES = 360 / UNITS;

// Each piece has a letter: a capital one for a corner. The units are counted from the cut in
// front to the right. Pieces are named after their colours, like those of a cube.
const PIECES = {
  A: "URF",
  B: "URB",
  C: "ULB",
  D: "ULF",
  E: "DRF",
  F: "DRB",
  G: "DLB",
  H: "DLF",
  a: "UF",
  b: "UR",
  c: "UB",
  d: "UL",
  e: "DF",
  f: "DR",
  g: "DB",
  h: "DL",
};

export const SOLVED_STATE = {
  top: "aAAbBBcCCdDD",
  bottom: "eEEfFFgGGhHH",
  isFlipped: false,
};

export const isCorner = (code) => code < "a";

export const getNameOfCode = (code) => PIECES[code];

const CODES = Object.fromEntries(
  Object.entries(PIECES).map(([code, name]) => [name, code])
);
export const getCodeOfName = (name) => CODES[name];

// Moves on the letters.

// units: how many of them go from the front to the left.
const turnLayer = (layer, units) => {
  const start = ((units % UNITS) + UNITS) % UNITS;
  return layer.slice(start) + layer.slice(0, start);
};

const hasFreeCut = (layer) =>
  [0, HALF].every((unit) => {
    const [before, after] = [layer.at(unit - 1), layer[unit]];
    return before !== after || !isCorner(after);
  });

export const canSlash = ({ top, bottom }) =>
  hasFreeCut(top) && hasFreeCut(bottom);

const turnOver = (layer) => [...layer.slice(0, HALF)].reverse().join("");

const slashState = (state) => {
  if (!canSlash(state)) throw new Error("A corner is in the way of /");
  const { top, bottom, isFlipped } = state;
  return {
    top: turnOver(bottom) + top.slice(HALF),
    bottom: turnOver(top) + bottom.slice(HALF),
    isFlipped: !isFlipped,
  };
};

const turnLayers = ({ top, bottom, isFlipped }, [upper, lower]) => ({
  top: turnLayer(top, upper),
  bottom: turnLayer(bottom, -lower),
  isFlipped,
});

// Pieces: { id, name, faces, layer, start, accTransform3 }, with the unit where each one
// starts. They are made at their solved place, and accTransform3 brings them from there.

const FACES = {
  up: "U",
  down: "D",
  left: "L",
  right: "R",
  front: "F",
  back: "B",
};

const toFaces = (name) =>
  Object.fromEntries(
    Object.entries(FACES).filter(([, letter]) => name.includes(letter))
  );

const toRadians = (degrees) => (degrees * Math.PI) / 180;

// Where the middle of a unit is, seen from the front to the right.
export const getAngle = (unit) => toRadians(DEGREES * unit);

const makeMatrix = (turnAngle, isUpsideDown) => {
  const toPoint = (degrees) => {
    const angle = toRadians(turnAngle(degrees));
    return [Math.sin(angle), 0, Math.cos(angle)];
  };
  return matrix([toPoint(90), [0, isUpsideDown ? -1 : 1, 0], toPoint(0)]);
};

const makeTurn = (units) =>
  makeMatrix((degrees) => degrees + units * DEGREES, false);

const makeTurnOver = (units) =>
  makeMatrix((degrees) => units * DEGREES - degrees, true);

const SLASH_MATRIX = makeTurnOver(HALF - 1);
const NO_TURN = makeTurn(0);

const MIDDLE = "M";
export const LEFT_MIDDLE = "LFB";
export const RIGHT_MIDDLE = "RFB";

const readLayer = (layer) =>
  [...layer].flatMap((code, start) => {
    const isStart = isCorner(code) ? layer.at(start - 1) !== code : true;
    return isStart ? [[code, start]] : [];
  });

const readPlaces = ({ top, bottom }) =>
  Object.fromEntries([
    ...readLayer(top).map(([code, start]) => [code, { layer: "U", start }]),
    ...readLayer(bottom).map(([code, start]) => [code, { layer: "D", start }]),
  ]);

const HOMES = readPlaces(SOLVED_STATE);

const makePiece = (code, id, { layer, start }) => {
  const home = HOMES[code];
  const width = isCorner(code) ? 2 : 1;
  const name = PIECES[code];
  return {
    id,
    name,
    faces: toFaces(name),
    layer,
    start,
    accTransform3:
      layer === home.layer
        ? makeTurn(start - home.start)
        : makeTurnOver(start + home.start + width - 1),
  };
};

const ALL_CODES = Object.keys(PIECES);

export const makePieces = (state) => {
  const places = readPlaces(state);
  return [
    ...ALL_CODES.map((code, id) => makePiece(code, id, places[code])),
    ...[LEFT_MIDDLE, RIGHT_MIDDLE].map((name, index) => {
      const isTurned = index === 1 && state.isFlipped;
      return {
        id: ALL_CODES.length + index,
        name,
        faces: toFaces(name),
        layer: MIDDLE,
        start: isTurned ? 1 : 0,
        accTransform3: isTurned ? SLASH_MATRIX : NO_TURN,
      };
    }),
  ];
};

const NUM_PIECES = ALL_CODES.length + 2;

export const isSquare1 = (cube) => cube.length === NUM_PIECES;
export const isSquare1Piece = (piece) => "start" in piece;

export const readState = (pieces) => {
  const layers = { U: [], D: [] };
  let isFlipped = false;
  for (const { name, layer, start } of pieces) {
    if (layer === MIDDLE) {
      if (name === RIGHT_MIDDLE) isFlipped = start === 1;
      continue;
    }
    const code = CODES[name];
    layers[layer][start] = code;
    if (isCorner(code)) layers[layer][(start + 1) % UNITS] = code;
  }
  return { top: layers.U.join(""), bottom: layers.D.join(""), isFlipped };
};

const SOLVED_PIECES = makePieces(SOLVED_STATE);

export const getSolvedSquare1 = () => SOLVED_PIECES;

// Moves.

const SLASH = "/";
const LAYER_MOVE = /^\((-?\d+),(-?\d+)\)$/;

// From -5 to 6, as at competitions.
export const shortenTurn = (units) => {
  const rest = ((units % UNITS) + UNITS) % UNITS;
  return rest > HALF ? rest - UNITS : rest;
};

// [x, y], or null for a slash.
export const readLayerMove = (notation) => {
  const match = LAYER_MOVE.exec(notation);
  return match && match.slice(1).map(Number);
};

export const writeLayerMove = (layers) =>
  `(${layers.map((units) => shortenTurn(units)).join()})`;

const changePieces = (change) => (pieces) =>
  makePieces(change(readState(pieces)));

// A turn of one unit alone would be over too fast to see it.
const MIN_TURN = 0.5;

// Turns only one layer.
const makeLayerMove = (layers) => {
  const isUpper = layers[0] !== 0;
  const units = isUpper ? layers[0] : layers[1];
  const numTurns = Math.max(MIN_TURN, Math.abs(units) / 3);
  return {
    id: writeLayerMove(layers),
    oppositeMoveId: writeLayerMove(layers.map((one) => -one)),
    layers,
    // Clockwise from above goes to the left in front, and from below to the right.
    rotationMatrix3: makeTurn(isUpper ? -units : units),
    numTurns,
    numHeads: Math.abs(units) === HALF ? 2 : 1,
    makeMove: changePieces((state) => turnLayers(state, layers)),
    findPieces: (pieces) =>
      pieces.filter(({ layer }) => layer === (isUpper ? "U" : "D")),
  };
};

// Both layers turn, one after the other.
const makeDoubleMove = (layers) => ({
  id: writeLayerMove(layers),
  oppositeMoveId: writeLayerMove(layers.map((one) => -one)),
  layers,
  numTurns: 1,
  numHeads: 1,
  parts: [makeLayerMove([layers[0], 0]), makeLayerMove([0, layers[1]])],
  makeMove: changePieces((state) => turnLayers(state, layers)),
  findPieces: (pieces) => pieces.filter(({ layer }) => layer !== MIDDLE),
});

const isInRightHalf = ({ name, layer, start }) =>
  layer === MIDDLE ? name === RIGHT_MIDDLE : start < HALF;

const SLASH_MOVE = {
  id: SLASH,
  oppositeMoveId: SLASH,
  rotationMatrix3: SLASH_MATRIX,
  numTurns: 1.5,
  numHeads: 2,
  // The upper part goes away from you, like R on a cube.
  isOtherWay: true,
  makeMove: changePieces(slashState),
  findPieces: (pieces) => pieces.filter(isInRightHalf),
};

const makeMove = (notation) => {
  if (notation === SLASH) return SLASH_MOVE;
  const layers = readLayerMove(notation)?.map(shortenTurn);
  if (!layers || layers.every((units) => units === 0)) return null;
  return layers.includes(0) ? makeLayerMove(layers) : makeDoubleMove(layers);
};

// There are not many of them, so each one is only made once.
const moves = new Map();

export const parseMove = (notation) => {
  if (!moves.has(notation)) {
    const move = makeMove(notation);
    if (!move) throw new Error(`Invalid move: ${notation}`);
    moves.set(notation, move);
  }
  return moves.get(notation);
};

export const parseAlgorithm = (algorithm) =>
  algorithm.trim().split(/\s+/).filter(Boolean).map(parseMove);

export const formatMove = ({ id }) => id;

export const getOppositeMove = ({ oppositeMoveId }) =>
  parseMove(oppositeMoveId);

export const invertAlgorithm = (algorithm) =>
  parseAlgorithm(algorithm)
    .reverse()
    .map(({ oppositeMoveId }) => oppositeMoveId)
    .join(" ");

export const makeCube = (algorithm) =>
  parseAlgorithm(algorithm).reduce(
    (pieces, move) => move.makeMove(pieces),
    SOLVED_PIECES
  );

const isSame = (one, other) =>
  one.top === other.top &&
  one.bottom === other.bottom &&
  one.isFlipped === other.isFlipped;

// It is only held in one way, so that is the same as solved.
export const isSolvedHoweverHeld = (pieces) =>
  isSame(readState(pieces), SOLVED_STATE);

// Turns of the user.

const USER_TURN = /^([UD])('?)$/;

// The keyboard has the letters of a cube, and there R is what / does here.
const isSlash = (notation) => notation === SLASH || /^R['2]?$/.test(notation);

export const isMove = (notation) =>
  isSlash(notation) || USER_TURN.test(notation) || LAYER_MOVE.test(notation);

// A layer turns to the next place where / goes, or as far as the solution says. planned: the
// next move of that. Gives null if there is no such move.
export const resolveTurn = (notation, pieces, planned) => {
  const state = readState(pieces);
  if (isSlash(notation)) return canSlash(state) ? SLASH : null;
  const match = USER_TURN.exec(notation);
  if (!match) return notation;
  const [, letter, suffix] = match;
  const index = letter === "U" ? 0 : 1;
  const sign = suffix ? -1 : 1;
  const write = (units) =>
    writeLayerMove(index === 0 ? [units, 0] : [0, units]);
  const wanted = planned?.layers?.[index] ?? 0;
  if (wanted * sign > 0) return write(wanted);
  const layer = index === 0 ? state.top : state.bottom;
  for (let count = 1; count <= HALF; count++) {
    const units = count * sign;
    if (hasFreeCut(turnLayer(layer, index === 0 ? units : -units))) {
      return write(units);
    }
  }
  return null;
};

// The key that the user has to press for a move, or for the first part of it.
export const getKeyOfMove = (notation) => {
  const layers = readLayerMove(notation);
  if (!layers) return notation;
  const [letter, units] = layers[0] === 0 ? ["D", layers[1]] : ["U", layers[0]];
  return `${letter}${units < 0 ? "'" : ""}`;
};

// The user turns one layer after the other, or a layer in several steps. This gives the turn
// and what is left of the move, if the turn is a part of it.
export const splitHalfTurn = (move, turn) => {
  if (!move.layers || !turn.layers) return null;
  const isPart = turn.layers.every(
    (units, index) =>
      units === 0 ||
      (units * move.layers[index] > 0 &&
        Math.abs(units) <= Math.abs(move.layers[index]))
  );
  if (!isPart) return null;
  const rest = move.layers.map((units, index) => units - turn.layers[index]);
  return [turn, parseMove(writeLayerMove(rest))];
};

// What the user made, as short as possible: turns of the layers that follow each other are
// one, and two slashes are none.
export const joinMoves = (notations) =>
  notations.reduce((joined, notation) => {
    const last = joined.at(-1);
    const others = joined.slice(0, -1);
    const layers = readLayerMove(notation);
    if (!layers) return last === SLASH ? others : [...joined, SLASH];
    const before = last && readLayerMove(last);
    const total = layers.map((units, index) =>
      shortenTurn(units + (before?.[index] ?? 0))
    );
    const kept = before ? others : joined;
    return total.every((units) => units === 0)
      ? kept
      : [...kept, writeLayerMove(total)];
  }, []);

// How much of a turn a move is, for the user who makes it in several steps.
export const countUnits = (notation) =>
  (readLayerMove(notation) ?? [1]).reduce(
    (sum, units) => sum + Math.abs(units),
    0
  );

// Compares a plan with what was made, like the function for a cube in nextMove.js.
export const followPlan = (plan, movesMade) => {
  const planned = joinMoves(plan.moves.split(" ").filter(Boolean));
  const made = joinMoves(movesMade.slice(plan.start));
  let numDone = 0;
  while (numDone < made.length && made[numDone] === planned[numDone]) {
    numDone++;
  }
  const numLeft = planned.length - numDone;
  const numAway = made.length - numDone;
  if (numAway === 0) {
    return { notation: planned[numDone], isBack: false, numLeft };
  }
  const last = made.at(-1);
  const next = planned[numDone];
  const [turned, wanted] = [last, next ?? SLASH].map(readLayerMove);
  if (numAway === 1 && turned && wanted) {
    const notation = writeLayerMove(
      wanted.map((units, index) => units - turned[index])
    );
    return { notation, isBack: false, numLeft };
  }
  return {
    notation: parseMove(last).oppositeMoveId,
    isBack: true,
    numLeft: numLeft + numAway,
  };
};

const NUM_SLASHES_OF_SCRAMBLE = 15;

// Every way to turn a layer so that / goes.
export const findFreeTurns = (layer, isUpper = true) =>
  Array.from({ length: UNITS }, (_, units) => shortenTurn(units)).filter(
    (units) => hasFreeCut(turnLayer(layer, isUpper ? units : -units))
  );

export const makeScramble = (random = Math.random) => {
  const pick = (list) => list[Math.floor(random() * list.length)];
  const notations = [];
  let state = SOLVED_STATE;
  for (let count = 0; count < NUM_SLASHES_OF_SCRAMBLE; count++) {
    let layers;
    do {
      layers = [
        pick(findFreeTurns(state.top)),
        pick(findFreeTurns(state.bottom, false)),
      ];
    } while (layers.every((units) => units === 0));
    state = slashState(turnLayers(state, layers));
    notations.push(writeLayerMove(layers), SLASH);
  }
  return parseAlgorithm(notations.join(" "));
};

// The same moves on the letters alone, which is much faster.
export const turnState = (state, algorithm) =>
  algorithm
    .split(" ")
    .filter(Boolean)
    .reduce((turned, notation) => {
      const layers = readLayerMove(notation);
      return layers ? turnLayers(turned, layers) : slashState(turned);
    }, state);

// Like the result of viewStickers for a cube: { UF: { U: "U0", F: "U0" }, ... }, with the
// place instead of a face. The letters come along under a sign that is not in the way of the
// names.
const STATE = Symbol("square1");

export const getPlaces = ({ name, layer, start }) =>
  Object.fromEntries([...name].map((letter) => [letter, `${layer}${start}`]));

// Only with the letters, which is enough for the stages.
export const wrapState = (state) => ({ [STATE]: state });

export const viewState = (state) => ({
  ...Object.fromEntries(
    makePieces(state).map((piece) => [piece.name, getPlaces(piece)])
  ),
  ...wrapState(state),
});

export const isSquare1View = (view) => Boolean(view[STATE]);

export const getState = (view) => view[STATE];

export const viewSquare1 = (pieces) => viewState(readState(pieces));

export const turnSquare1 = (view, algorithm) =>
  viewState(turnState(view[STATE], algorithm));
