// Reads the turns of a mix that somebody typed or copied from anywhere.
import { MEGAMINX } from "../../puzzles/megaminx/minxMoves.js";
import { PYRAMID } from "../../puzzles/pyramid/pyramidMoves.js";
import { SKEWB } from "../../puzzles/skewb/skewbMoves.js";
import {
  SOLVED_STATE,
  SQUARE1,
  canSlash,
  turnState,
  writeLayerMove,
} from "../../puzzles/square1/square1Moves.js";

const SUFFIX = "('2|2'|2|')?";
const SMALL = new RegExp(`^([UDLRFB])${SUFFIX}`);
// Two layers are written as Rw or r.
const BIG = new RegExp(`^([UDLRFB]w?|[udlrfb])${SUFFIX}`);
// A small letter is only a tip here.
const PYRAMID_TURN = new RegExp(`^([ULRBulrb])${SUFFIX}`);
const SKEWB_TURN = new RegExp(`^([ULRB])${SUFFIX}`);
const CORNER_TURNS = { [PYRAMID]: PYRAMID_TURN, [SKEWB]: SKEWB_TURN };

// Phones have other signs in the place of '.
const APOSTROPHES = /[\u2018\u2019\u2032\u0060\u00b4]/g;
const BETWEEN = /^[\s(),.;]+/;
const MAX_TURNS = 200;

const formatLayer = (layer) =>
  /[a-z]/.test(layer[0]) ? `${layer.toUpperCase()}w` : layer;

const shortenWrong = (rest) => rest.split(/\s/)[0].slice(0, 12);

const MINUS = /[\u2010-\u2015\u2212]/g;
// Such as (1,0), also without the brackets, or the slash.
const SQUARE1_TURN = /^(?:\(?([+-]?\d{1,2}),([+-]?\d{1,2})\)?|\/)/;

// The beginning of a turn, while somebody still types.
const SQUARE1_BEGINNING = /^\(?([+-]?\d{0,2}(,[+-]?)?)?$/;

// Like below, for a Square-1. A slash only counts where it goes. Gives { unfinished }, the
// turns so far, when only the end of the last one is missing.
const readSquare1Turns = (text) => {
  let rest = text.replace(MINUS, "-").replace(/\s+/g, "");
  let state = SOLVED_STATE;
  const turns = [];
  while (rest) {
    const match = SQUARE1_TURN.exec(rest);
    const isSlash = match?.[0] === "/";
    if (!match && SQUARE1_BEGINNING.test(rest)) {
      return { unfinished: turns.join(" ") };
    }
    if (!match || turns.length === MAX_TURNS || (isSlash && !canSlash(state))) {
      return { wrong: shortenWrong(rest) };
    }
    const turn = isSlash ? "/" : writeLayerMove(match.slice(1).map(Number));
    if (turn !== "(0,0)") turns.push(turn);
    state = turnState(state, turn);
    rest = rest.slice(match[0].length).replace(/^[,;.]+/, "");
  }
  return { turns: turns.join(" ") };
};

// Such as R++ or D--, and U or U' at the end of a line.
const MINX_TURN = /^(?:[RD](?:\+\+|--)|U'?(?![+-]))/;

// Like below, for a Megaminx.
const readMinxTurns = (text) => {
  let rest = text
    .replace(MINUS, "-")
    .replace(APOSTROPHES, "'")
    .replace(BETWEEN, "");
  const turns = [];
  while (rest) {
    const turn = MINX_TURN.exec(rest)?.[0];
    if (!turn || turns.length === MAX_TURNS)
      return { wrong: shortenWrong(rest) };
    turns.push(turn);
    rest = rest.slice(turn.length).replace(BETWEEN, "");
  }
  return { turns: turns.join(" ") };
};

// Gives { turns } as the app writes them, or { wrong }, the part that is no turn of this
// cube. Spaces may be missing.
export const readTurns = (text, cubeSize) => {
  if (cubeSize === SQUARE1) return readSquare1Turns(text);
  if (cubeSize === MEGAMINX) return readMinxTurns(text);
  const hasCornerTurns = cubeSize in CORNER_TURNS;
  const pattern = CORNER_TURNS[cubeSize] ?? (cubeSize > 3 ? BIG : SMALL);
  let rest = text.replace(APOSTROPHES, "'").replace(BETWEEN, "");
  const turns = [];
  while (rest) {
    const match = pattern.exec(rest);
    if (!match || turns.length === MAX_TURNS) {
      return { wrong: shortenWrong(rest) };
    }
    const [all, layer, suffix = ""] = match;
    const isTwice = suffix.includes("2");
    turns.push(
      hasCornerTurns
        ? // Twice a third of a turn is the same as once back.
          layer + (isTwice ? (suffix === "2" ? "'" : "") : suffix)
        : formatLayer(layer) + (isTwice ? "2" : suffix)
    );
    rest = rest.slice(all.length).replace(BETWEEN, "");
  }
  return { turns: turns.join(" ") };
};

const toNumber = (text) => {
  const number = text
    .trim()
    .replace(/[\u0660-\u0669]/g, (digit) => digit.charCodeAt(0) - 0x0660)
    .replace(/[,\u066b]/, ".");
  if (number === "") return 0;
  return /^(\d+\.?\d*|\.\d+)$/.test(number) ? Number(number) : NaN;
};

const MAX_MINUTES = 600;

// The time in milliseconds, or null if it is none.
export const readTime = (minutes, seconds) => {
  const numMinutes = toNumber(minutes);
  const numSeconds = toNumber(seconds);
  if (!Number.isInteger(numMinutes) || Number.isNaN(numSeconds)) return null;
  // More than a minute of seconds is only clear without minutes.
  if (numMinutes > 0 && numSeconds >= 60) return null;
  const time = Math.round((numMinutes * 60 + numSeconds) * 1000);
  return time >= 10 && time < MAX_MINUTES * 60_000 ? time : null;
};
