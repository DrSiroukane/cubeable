// The shortest way to a star, for the hint of the timer. The solver looks for three corners
// first, like the lessons, which often takes longer.
import {
  findFreeTurns,
  isCorner,
  joinMoves,
  turnState,
  writeLayerMove,
} from "./square1Moves.js";
import { getShape, isCubeShape, isStar } from "./square1Stages.js";

const SLASH = "/";

// The same shape however the layer is turned.
const nameShape = (layer) => {
  const shape = getShape(layer);
  return [...shape]
    .map((_, unit) => shape.slice(unit) + shape.slice(0, unit))
    .sort()[0];
};

const getSize = (turn) => turn.reduce((sum, units) => sum + Math.abs(units), 0);

// The small ones first.
const listTurns = ({ top, bottom }) => {
  const lowerTurns = findFreeTurns(bottom, false);
  return findFreeTurns(top)
    .flatMap((upper) => lowerTurns.map((lower) => [upper, lower]))
    .sort((one, other) => getSize(one) - getSize(other))
    .map(writeLayerMove);
};

// Gives the moves, and the six corners of the star as { codes }. There are no moves if it is
// a star already, or even a cube.
export const findShortStar = (start) => {
  if (isStar(start) || isCubeShape(start)) return { moves: [], codes: [] };
  const seen = new Set();
  let ways = [{ state: start, moves: [] }];
  while (ways.length > 0) {
    const next = [];
    for (const way of ways) {
      for (const turn of listTurns(way.state)) {
        const state = turnState(way.state, `${turn} ${SLASH}`);
        const moves = [...way.moves, turn, SLASH];
        if (isStar(state)) {
          const codes = [...new Set(state.top)].filter(isCorner);
          return { moves: joinMoves(moves), codes };
        }
        const name = nameShape(state.top) + nameShape(state.bottom);
        if (seen.has(name)) continue;
        seen.add(name);
        next.push({ state, moves });
      }
    }
    ways = next;
  }
  throw new Error("This Square-1 cannot become a star");
};
