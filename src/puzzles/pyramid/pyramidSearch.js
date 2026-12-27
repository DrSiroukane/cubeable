// Finds the moves that solve a pyramid in as few turns as wanted. The tips are left out,
// as each of them only needs its own turn.
//
// Without them there are 933,120 positions, and none needs more than 11 turns.
import { viewStickers } from "../../solvers/stages.js";
import {
  CORNERS,
  FACES_BY_CORNER,
  getSolvedPyramid,
  turnPyramid,
} from "./pyramidMoves.js";
import { PYRAMID_CENTRES, PYRAMID_EDGES } from "./pyramidStages.js";

const CORNER_LETTERS = Object.keys(CORNERS);
const NUM_EDGES = PYRAMID_EDGES.length;

// A position is { edges, centres }. For each place of an edge, edges has the number of
// the edge there, times two, and one more if it is flipped. For each corner, centres has
// how often its centre was turned.
export const SOLVED = {
  edges: PYRAMID_EDGES.map((_, index) => index * 2),
  centres: CORNER_LETTERS.map(() => 0),
};

const sortName = (letters) => [...letters].sort().join("");

// Where a turn takes the edge of each place: [place, whether it is flipped there].
const makeWays = (view, move) => {
  const turned = turnPyramid(view, move);
  return PYRAMID_EDGES.map((name) => {
    const faces = Object.values(turned[name]);
    const place = PYRAMID_EDGES.findIndex(
      (other) => sortName(other) === sortName(faces)
    );
    const isFlipped = turned[name][name[0]] !== PYRAMID_EDGES[place][0];
    return [place, isFlipped ? 1 : 0];
  });
};

const makeTurns = () => {
  const view = viewStickers(getSolvedPyramid());
  return CORNER_LETTERS.flatMap((letter, corner) =>
    ["", "'"].map((suffix, index) => ({
      move: `${letter}${suffix}`,
      corner,
      numThirds: index + 1,
      ways: makeWays(view, `${letter}${suffix}`),
    }))
  );
};

const turnEdges = (edges, { ways }) => {
  const next = [];
  ways.forEach(([place, flip], from) => {
    next[place] = edges[from] ^ flip;
  });
  return next;
};

const turnCentres = (centres, { corner, numThirds }) =>
  centres.with(corner, (centres[corner] + numThirds) % 3);

const getKey = (edges) =>
  edges.reduce((key, edge) => key * NUM_EDGES * 2 + edge, 0);

// The same for a pyramid with yellow below and green in front. view: what viewStickers
// gives.
export const readPosition = (view) => {
  const solved = viewStickers(getSolvedPyramid());
  const edges = [];
  PYRAMID_EDGES.forEach((name, index) => {
    const faces = Object.values(view[name]);
    const place = PYRAMID_EDGES.findIndex(
      (other) => sortName(other) === sortName(faces)
    );
    const isFlipped = view[name][name[0]] !== PYRAMID_EDGES[place][0];
    edges[place] = index * 2 + (isFlipped ? 1 : 0);
  });
  const centres = CORNER_LETTERS.map((letter) => {
    const name = PYRAMID_CENTRES.find(
      (centre) => !centre.includes(FACES_BY_CORNER[letter])
    );
    const [colour] = name;
    return ["", letter, `${letter}'`].findIndex(
      (moves) => turnPyramid(solved, moves)[name][colour] === view[name][colour]
    );
  });
  return { edges, centres };
};

// How many turns the edges alone need at least, for all their 11,520 positions.
const measureEdges = (turns) => {
  const distances = new Map([[getKey(SOLVED.edges), 0]]);
  let current = [SOLVED.edges];
  for (let distance = 1; current.length > 0; distance++) {
    const next = [];
    for (const edges of current) {
      for (const turn of turns) {
        const turned = turnEdges(edges, turn);
        const key = getKey(turned);
        if (distances.has(key)) continue;
        distances.set(key, distance);
        next.push(turned);
      }
    }
    current = next;
  }
  return distances;
};

// Only made when somebody needs it.
let tables = null;
const getTables = () => {
  if (!tables) {
    const turns = makeTurns();
    tables = { turns, distances: measureEdges(turns) };
  }
  return tables;
};

export const getTurns = () => getTables().turns;

// The moves that solve a position in exactly so many turns, or null.
export const findSolution = (
  { edges, centres },
  numTurns,
  turns = getTurns(),
  last = null
) => {
  const { distances } = getTables();
  const numNeeded = Math.max(
    distances.get(getKey(edges)),
    centres.filter(Boolean).length
  );
  if (numNeeded > numTurns) return null;
  if (numTurns === 0) return [];
  for (const turn of turns) {
    if (turn.corner === last) continue;
    const rest = findSolution(
      { edges: turnEdges(edges, turn), centres: turnCentres(centres, turn) },
      numTurns - 1,
      turns,
      turn.corner
    );
    if (rest) return [turn.move, ...rest];
  }
  return null;
};
