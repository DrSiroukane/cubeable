// How to begin with a mix, for somebody who wants to find it out step by step.
import { findMiniLayer } from "../../solvers/miniShortest.js";
import { planShortCross } from "../../solvers/shortCross.js";
import { viewStickers } from "../../solvers/stages.js";
import { makeCube } from "../../logic/moves3x3.js";
import { findMinxSpots } from "../../puzzles/megaminx/minxFacelets.js";
import { MEGAMINX } from "../../puzzles/megaminx/minxMoves.js";
import { solveMegaminx } from "../../puzzles/megaminx/minxSolver.js";
import { WHITE_STAR } from "../../puzzles/megaminx/minxStages.js";
import { findPyramidSpots } from "../../puzzles/pyramid/pyramidFacelets.js";
import {
  PYRAMID,
  makeCube as makePyramid,
} from "../../puzzles/pyramid/pyramidMoves.js";
import { solvePyramid } from "../../puzzles/pyramid/pyramidSolver.js";
import { findSkewbSpots } from "../../puzzles/skewb/skewbFacelets.js";
import { SKEWB } from "../../puzzles/skewb/skewbMoves.js";
import { findWhiteSide } from "../../puzzles/skewb/skewbSide.js";
import { WHITE_SIDE } from "../../puzzles/skewb/skewbStages.js";
import {
  SQUARE1,
  getNameOfCode,
  makeCube as makeSquare1,
  readState,
} from "../../puzzles/square1/square1Moves.js";
import { findShortStar } from "../../puzzles/square1/square1Star.js";
import { makeTimedMinx, makeTimedSkewb } from "./timerScramble.js";

// A mix is made with white on top, and solved with white at the bottom. The cubes of the
// app begin with white at the bottom.
const TURN_OVER = "z2";

// Where each edge is in the picture: the face, and the sticker on it.
const EDGES = [
  ["U5", "R1"],
  ["U7", "F1"],
  ["U3", "L1"],
  ["U1", "B1"],
  ["D5", "R7"],
  ["D1", "F7"],
  ["D3", "L7"],
  ["D7", "B7"],
  ["F5", "R3"],
  ["F3", "L5"],
  ["B5", "L3"],
  ["B3", "R5"],
];
const PICTURE_FACES = "URFDLB";

// The colours of the picture have other letters, as it has white on top.
const IN_PICTURE = { D: "U", U: "D", L: "R", R: "L", F: "F", B: "B" };

// Which stickers of the picture belong to these edges, as the face and the sticker.
export const findEdgesInPicture = (faces, edges) => {
  const wanted = edges.map((edge) =>
    [...edge]
      .map((letter) => IN_PICTURE[letter])
      .sort()
      .join("")
  );
  const read = ([face, index]) => faces[PICTURE_FACES.indexOf(face)][index];
  return EDGES.filter((places) =>
    wanted.includes(places.map(read).sort().join(""))
  )
    .flat()
    .map(([face, index]) => `${PICTURE_FACES.indexOf(face)} ${index}`);
};

const planCross = (scramble) => {
  const cube = makeCube(`${TURN_OVER} ${scramble} ${TURN_OVER}`);
  return { kind: "cross", ...planShortCross(viewStickers(cube)) };
};

const planLayer = (scramble) => ({
  kind: "layer",
  ...findMiniLayer(makeCube(`${TURN_OVER} ${scramble}`)),
});

// The easy pieces, which hardly need any thinking. steps: the tips and then the lower
// centres, each with the stickers to look at in the picture. Those that are right already
// are left out.
const planPyramid = (scramble) => {
  const pyramid = makePyramid(scramble);
  const parts = solvePyramid(pyramid, "pyraTips");
  const steps = [
    ["tips", "pyraTip"],
    ["centres", "pyraCentre"],
  ].map(([id, noteId]) => {
    const own = parts.filter(({ note }) => note.id === noteId);
    return {
      id,
      moves: own.map(({ moves }) => moves),
      marked: findPyramidSpots(
        pyramid,
        own.flatMap(({ note }) => note.pieces)
      ),
    };
  });
  return {
    kind: "pyramid",
    moves: parts.map(({ moves }) => moves),
    steps: steps.filter(({ moves }) => moves.length > 0),
  };
};

// The corner that points at you has white on top and never moves, so the white side will
// be on top. steps: which pieces belong to it, and then the turns.
const planSkewb = (scramble) => {
  const skewb = makeTimedSkewb(scramble);
  const moves = findWhiteSide(viewStickers(skewb));
  const marked = findSkewbSpots(skewb, WHITE_SIDE);
  return {
    kind: "skewb",
    moves,
    steps: ["side", "turns"].map((id) => ({ id, moves, marked })),
  };
};

// steps: which corners become the star, and then the turns.
const planSquare1 = (scramble) => {
  const pieces = makeSquare1(scramble);
  const { moves, codes } = findShortStar(readState(pieces));
  const names = codes.map(getNameOfCode);
  const marked = pieces
    .filter(({ name }) => names.includes(name))
    .map(({ id }) => id);
  return {
    kind: "square1",
    moves,
    steps: ["corners", "turns"].map((id) => ({ id, moves, marked })),
  };
};

// steps: the white edges, then the turns for the first one that is not in its place, and
// then those for the whole star. The solution begins with turning white down.
const planMegaminx = (scramble) => {
  const minx = makeTimedMinx(scramble);
  const parts = solveMegaminx(minx, "minxStar");
  const [turned, turns] = [true, false].map((isHold) =>
    parts.filter(({ note }) => (note.id === "minxWhiteBelow") === isHold)
  );
  const write = (some) => [...turned, ...some].map(({ moves }) => moves);
  const mark = (pieces) => findMinxSpots(minx, pieces);
  const star = mark(["D", ...WHITE_STAR]);
  return {
    kind: "megaminx",
    moves: turns.flatMap(({ moves }) => moves.split(" ")),
    steps: [
      { id: "edges", moves: write(turns), marked: star },
      {
        id: "first",
        moves: write(turns.slice(0, 1)),
        marked: mark(["D", ...(turns[0]?.note.pieces ?? [])]),
      },
      { id: "turns", moves: write(turns), marked: star },
    ],
  };
};

// The first stage of a big cube is no matter of a few moves, so it has no hint.
const PLANS = {
  2: planLayer,
  3: planCross,
  [PYRAMID]: planPyramid,
  [SKEWB]: planSkewb,
  [SQUARE1]: planSquare1,
  [MEGAMINX]: planMegaminx,
};

export const planStart = (cubeSize, scramble) =>
  PLANS[cubeSize]?.(scramble) ?? { kind: "big" };
