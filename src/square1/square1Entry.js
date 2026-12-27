// A real Square-1, as somebody typed it in: its 16 pieces one after the other, and then how
// the middle layer looks. First the upper layer, from the cut in front to the right all the
// way around, and then the lower one in the same way.
import {
  SOLVED_STATE,
  UNITS,
  canSlash,
  getNameOfCode,
  invertAlgorithm,
  isCorner,
  readState,
} from "./square1Moves.js";
import { findShortWay } from "./square1Search.js";

const listPieces = (layer) =>
  [...layer].filter(
    (code, unit) => !isCorner(code) || layer[unit - 1] !== code
  );

const ALL_PIECES = [SOLVED_STATE.top, SOLVED_STATE.bottom].flatMap(listPieces);
export const NUM_PIECES = ALL_PIECES.length;

export const STRAIGHT = "straight";
export const TURNED = "turned";

// Everything that can be typed in.
export const SQUARE1_ENTRIES = [...ALL_PIECES, STRAIGHT, TURNED];

// To choose from: the yellow corners, the white ones, and the edges in the same way.
export const ROWS = [isCorner, (code) => !isCorner(code)].flatMap((isOfKind) =>
  [SOLVED_STATE.top, SOLVED_STATE.bottom].map((layer) =>
    listPieces(layer).filter(isOfKind)
  )
);

export const makeEmptySquare1 = () => Array(NUM_PIECES + 1).fill(null);

const getWidth = (code) => (isCorner(code) ? 2 : 1);

const toPlace = (unit) => ({
  layer: unit < UNITS ? "U" : "D",
  start: unit % UNITS,
});

// Where the pieces are, and the place for the next one if there is one. Without gaps, as
// every piece comes after the one before.
export const placePieces = (entries) => {
  let unit = 0;
  const placed = [];
  for (const code of entries.slice(0, NUM_PIECES)) {
    if (!code) break;
    placed.push({ code, name: getNameOfCode(code), ...toPlace(unit) });
    unit += getWidth(code);
  }
  return { placed, next: unit < 2 * UNITS ? toPlace(unit) : null };
};

// A corner cannot lie over the cut, in front or at the back.
export const fits = (code, { start }) =>
  !isCorner(code) || (start + 1) % (UNITS / 2) !== 0;

export const isEntryFull = (entries) => !entries.includes(null);

const toState = (entries) => {
  const units = entries
    .slice(0, NUM_PIECES)
    .map((code) => code.repeat(getWidth(code)))
    .join("");
  return {
    top: units.slice(0, UNITS),
    bottom: units.slice(UNITS),
    isFlipped: entries[NUM_PIECES] === TURNED,
  };
};

// The moves that scramble a solved one like this. Every way to put the pieces in is one
// that turns can reach.
export const findSquare1Setup = (entries) => {
  const state = toState(entries);
  if (!canSlash(state)) throw new Error("A corner lies over the cut");
  return invertAlgorithm(findShortWay(state));
};

export const readSquare1Entries = (pieces) => {
  const state = readState(pieces);
  // While a layer is on its way. Its pieces could not be typed in like that.
  if (!canSlash(state)) return makeEmptySquare1();
  return [
    ...[state.top, state.bottom].flatMap(listPieces),
    state.isFlipped ? TURNED : STRAIGHT,
  ];
};
