// Solves a Square-1 like the lessons, one part after the other. The words for the notes are
// under the same ids in enSquare1.js.
import { countStagesInView } from "../lessons/stages.js";
import {
  SOLVED_STATE,
  UNITS,
  findFreeTurns,
  getNameOfCode,
  isCorner,
  joinMoves,
  readState,
  shortenTurn,
  turnState,
  wrapState,
  writeLayerMove,
} from "./square1Moves.js";
import {
  CHANGE_ONE_EDGE,
  CHANGE_TWO_EDGES,
  FIX_MIDDLE,
  SHAPE_CASES,
  SMALL_TURN,
  SMALL_TURN_BACK,
  SQUARE1_CORNERS,
  SQUARE1_STAGES,
  SWAP_EDGES,
  SWAP_LOWER_CORNERS,
  SWAP_ONE_PAIR,
  SWAP_UPPER_CORNERS,
  getShape,
} from "./square1Stages.js";

const SLASH = "/";

const join = (...parts) =>
  joinMoves(parts.join(" ").split(" ").filter(Boolean)).join(" ");

const turnTop = (units) => (units ? writeLayerMove([units, 0]) : "");
const turnBottom = (units) => (units ? writeLayerMove([0, units]) : "");
const turnBoth = (upper, lower) =>
  upper || lower ? writeLayerMove([upper, lower]) : "";

const bySize = (one, other) => Math.abs(one) - Math.abs(other);

const getFreeTurnsOf = ({ top, bottom }) => ({
  upper: findFreeTurns(top).sort(bySize),
  lower: findFreeTurns(bottom, false).sort(bySize),
});

const turn = (state, moves) => turnState(state, moves);

// 1. The star.

const NUM_IN_HALF = 3;
const THREE = "C".repeat(2 * NUM_IN_HALF);
const LEFT = UNITS / 2;

const isThreeOnTheLeft = (layer) => getShape(layer.slice(LEFT)) === THREE;
const isThreeOnTheRight = (layer) => getShape(layer.slice(0, LEFT)) === THREE;

// How to turn the layers so that something is true, with the smallest turns first.
const findTopTurn = (state, isReady) =>
  getFreeTurnsOf(state).upper.find((units) =>
    isReady(turn(state, turnTop(units)).top)
  );
const findBottomTurn = (state, isReady) =>
  getFreeTurnsOf(state).lower.find((units) =>
    isReady(turn(state, turnBottom(units)).bottom)
  );

const getCornersIn = (layer) =>
  [...new Set(layer)].filter(isCorner).map(getNameOfCode);

// The most corners that follow each other.
const countInRow = (layer) => {
  const shape = getShape(layer);
  const rows = `${shape}${shape}`.match(/C+/g) ?? [""];
  return Math.min(6, Math.floor(Math.max(...rows.map((r) => r.length)) / 2));
};

const hasThree = (state) =>
  findTopTurn(state, isThreeOnTheLeft) !== undefined ||
  findBottomTurn(state, isThreeOnTheRight) !== undefined;

const findThree = (state) => {
  let ways = [{ state, moves: "" }];
  for (;;) {
    ways = ways.flatMap((way) => {
      const { upper, lower } = getFreeTurnsOf(way.state);
      return upper.flatMap((x) =>
        lower.map((y) => {
          const moves = join(turnBoth(x, y), SLASH);
          return {
            state: turn(way.state, moves),
            moves: join(way.moves, moves),
          };
        })
      );
    });
    const found = ways.find((way) => hasThree(way.state));
    if (found) return found.moves;
  }
};

// How many times / is needed until three corners below follow each other.
const countToThree = (start) => {
  const getKey = ({ top, bottom }) => getShape(top + bottom);
  const seen = new Set([getKey(start)]);
  let states = [start];
  for (let count = 0; states.length > 0; count++) {
    if (states.some((one) => countInRow(one.bottom) >= NUM_IN_HALF)) {
      return count;
    }
    states = states.flatMap((state) =>
      getFreeTurnsOf(state).lower.flatMap((units) => {
        const next = turn(state, join(turnBottom(units), SLASH));
        if (seen.has(getKey(next))) return [];
        seen.add(getKey(next));
        return [next];
      })
    );
  }
  return Infinity;
};

const solveStar = (state) => {
  if (!hasThree(state)) {
    return {
      note: { id: "sq1FindThree", pieces: SQUARE1_CORNERS },
      moves: findThree(state),
    };
  }
  if (!isThreeOnTheLeft(state.top)) {
    const units = findTopTurn(state, isThreeOnTheLeft);
    if (units !== undefined) {
      const moves = turnTop(units);
      const pieces = getCornersIn(turn(state, moves).top.slice(LEFT));
      return { note: { id: "sq1ThreeLeft", pieces }, moves };
    }
    const lower = findBottomTurn(state, isThreeOnTheRight);
    const moves = join(turnBottom(lower), SLASH, "(6,0)");
    const pieces = getCornersIn(turn(state, moves).top.slice(LEFT));
    return { note: { id: "sq1ThreeUp", pieces }, moves };
  }
  const last = findBottomTurn(state, isThreeOnTheRight);
  if (last !== undefined) {
    const held = turn(state, turnBottom(last));
    return {
      note: {
        id: "sq1LastThree",
        pieces: getCornersIn(held.bottom.slice(0, LEFT)),
      },
      moves: join(turnBottom(last), SLASH),
    };
  }
  // The row below gets longer, and the three on the left stay.
  const ways = getFreeTurnsOf(state).lower.map((units) => {
    const moves = join(turnBottom(units), SLASH);
    const next = turn(state, moves);
    return { moves, count: countInRow(next.bottom), next };
  });
  const longest = Math.max(...ways.map(({ count }) => count));
  const [best] = ways
    .filter(({ count }) => count === longest)
    .map((way) => ({ ...way, distance: countToThree(way.next) }))
    .sort((one, other) => one.distance - other.distance);
  return {
    note: {
      id: "sq1LongerRow",
      count: Math.min(NUM_IN_HALF, best.count),
      pieces: getCornersIn(best.next.bottom),
    },
    moves: best.moves,
  };
};

// 2. The shape of a cube.

const solveShape = (state) => {
  // All corners of the star look the same, but one can be cut.
  const upper = getFreeTurnsOf(state).upper[0];
  for (const [count, { units, moves }] of Object.entries(SHAPE_CASES)) {
    const lower = getFreeTurnsOf(state).lower.find(
      (one) => getShape(turn(state, turnBottom(one)).bottom) === units
    );
    if (lower === undefined) continue;
    return {
      note: {
        id: "sq1BetweenCorners",
        count: Number(count),
        moves: moves.join(" "),
        pieces: getCornersIn(state.bottom),
      },
      moves: join(turnBoth(upper, lower), ...moves),
    };
  }
  throw new Error("This is no star");
};

// From here on, the layers are squares. This turns them so that an edge is in front.
const straighten = ({ top, bottom }) => {
  const find = (layer, isUpper) =>
    [0, 1, -1].find((units) => {
      const at = (unit) => layer.at((unit + UNITS) % UNITS);
      return !isCorner(at(isUpper ? units : -units));
    });
  return [find(top, true), find(bottom, false)];
};

const QUARTERS = [0, 3, -3, 6];
const QUARTER_TURNS = QUARTERS.flatMap((x) => QUARTERS.map((y) => [x, y])).sort(
  (one, other) =>
    Math.abs(one[0]) +
    Math.abs(one[1]) -
    Math.abs(other[0]) -
    Math.abs(other[1])
);

const add = (one, other) =>
  turnBoth(...one.map((units, index) => shortenTurn(units + other[index])));

// The shortest way in the number of steps. steps: { moves, id, cost }, each after a quarter
// turn of the layers.
const findSteps = (start, steps, isDone, getKey) => {
  const seen = new Map([[getKey(start), 0]]);
  const queue = [{ state: start, cost: 0, path: [] }];
  while (queue.length > 0) {
    queue.sort((one, other) => one.cost - other.cost);
    const { state, cost, path } = queue.shift();
    if (isDone(state)) return path;
    for (const step of steps) {
      for (const turns of QUARTER_TURNS) {
        const moves = join(turnBoth(...turns), step.moves);
        const next = turn(state, moves);
        const key = getKey(next);
        const total = cost + step.cost;
        if ((seen.get(key) ?? Infinity) <= total) continue;
        seen.set(key, total);
        queue.push({
          state: next,
          cost: total,
          path: [...path, { ...step, turns, before: state, after: next }],
        });
      }
    }
  }
  throw new Error("Cannot solve this Square-1");
};

const isWhite = (code) => getNameOfCode(code)?.startsWith("D");

const readColours = (layer, isOfKind) =>
  [...layer]
    .filter((code, unit) => isOfKind(code) && layer.at(unit - 1) !== code)
    .map((code) => (isWhite(code) ? "D" : "U"))
    .join("");

const isEdge = (code) => !isCorner(code);

// The same wherever the layers are turned.
const getSmallest = (text) =>
  [...text]
    .map((_, index) => text.slice(index) + text.slice(0, index))
    .sort()[0];

const getChanged = (before, after) => {
  const isOnTop = (state, code) => state.top.includes(code);
  return [...new Set(before.top + before.bottom)]
    .filter((code) => isOnTop(before, code) !== isOnTop(after, code))
    .map(getNameOfCode);
};

// 3. The white corners below.

const countWhite = (layer) =>
  readColours(layer, isCorner).replaceAll("U", "").length;

const NOTES_OF_CORNERS = { 1: "sq1OneCornerUp", 4: "sq1AllCornersUp" };

const solveCorners = (state) => {
  const straight = straighten(state);
  const start = turn(state, join(turnBoth(...straight), SMALL_TURN));
  const isDone = ({ bottom }) => countWhite(bottom) === 4;
  const path = findSteps(
    start,
    [{ moves: SLASH, cost: 1 }],
    isDone,
    ({ top, bottom }) =>
      [top, bottom]
        .map((layer) => getSmallest(readColours(layer, isCorner)))
        .join()
  );
  const [first] = path;
  const isLast = path.length === 1;
  const count = countWhite(state.top);
  const id = isLast
    ? "sq1TwoCorners"
    : (NOTES_OF_CORNERS[count] ?? "sq1OtherCorners");
  return {
    note: {
      id,
      count,
      pieces: getChanged(first.before, first.after).filter(
        (name) => name.length === 3
      ),
    },
    // The small turn stays until all of them are below.
    moves: join(
      add(straight, first.turns),
      SMALL_TURN,
      SLASH,
      isLast ? SMALL_TURN_BACK : ""
    ),
  };
};

// 4. The white edges below.

const EDGE_STEPS = [
  { id: "sq1TwoEdges", moves: CHANGE_TWO_EDGES, cost: 2 },
  { id: "sq1OneEdge", moves: CHANGE_ONE_EDGE, cost: 5 },
];

const solveEdges = (state) => {
  const straight = straighten(state);
  const [{ id, moves, turns, before, after }] = findSteps(
    turn(state, turnBoth(...straight)),
    EDGE_STEPS,
    ({ bottom }) => [...bottom].every(isWhite),
    ({ top, bottom }) =>
      [top, bottom]
        .map((layer) => getSmallest(readColours(layer, isEdge)))
        .join()
  );
  return {
    note: { id, pieces: getChanged(before, after) },
    moves: join(add(straight, turns), moves),
  };
};

// 5. The corners to their final places.

const { top: TOP, bottom: BOTTOM } = SOLVED_STATE;

const readPieces = (layer, isOfKind) => [
  ...new Set([...layer].filter(isOfKind)),
];

// Whether the second piece belongs to the right of the first one.
const isPair = (solved, one, other) => {
  const right = readPieces(solved, isCorner);
  return right[(right.indexOf(one) + 1) % right.length] === other;
};

const UPPER = {
  solved: TOP,
  get: ({ top }) => top,
  moves: SWAP_UPPER_CORNERS,
  id: "sq1UpperCorners",
  hold: (units) => [units, 0],
};
const LOWER = {
  solved: BOTTOM,
  get: ({ bottom }) => bottom,
  moves: SWAP_LOWER_CORNERS,
  id: "sq1LowerCorners",
  hold: (units) => [0, units],
};

const isInOrder = ({ solved, get }, state) => {
  const corners = readPieces(get(state), isCorner);
  return corners.every((code, index) =>
    isPair(solved, code, corners[(index + 1) % corners.length])
  );
};

const solvePlaces = (state) => {
  const straight = straighten(state);
  const held = turn(state, turnBoth(...straight));
  const layer = [UPPER, LOWER].find((one) => !isInOrder(one, held));
  // At the back are the second and the third corner, counted from the front to the right.
  const isPairAtBack = (units) => {
    const [, second, third] = readPieces(
      layer.get(turn(held, turnBoth(...layer.hold(units)))),
      isCorner
    );
    return isPair(layer.solved, second, third);
  };
  const units = QUARTERS.find(isPairAtBack);
  const ready = turn(held, turnBoth(...layer.hold(units ?? 0)));
  const corners = readPieces(layer.get(ready), isCorner);
  return {
    note: {
      id: units === undefined ? "sq1NoPair" : layer.id,
      moves: layer.moves,
      pieces: [corners[0], corners[3]].map(getNameOfCode),
    },
    moves: join(add(straight, layer.hold(units ?? 0)), layer.moves),
  };
};

// 6. The edges to their final places.

// For each corner, which edge is to the right of it: 0 for the one that belongs there, 1 for
// the next one, and so on.
const readEdges = (layer, solved) => {
  const [corners, edges] = [isCorner, isEdge].map((isOfKind) =>
    readPieces(solved, isOfKind)
  );
  return corners.map((corner) => {
    const unit = layer.lastIndexOf(corner);
    const isCut = layer[0] === corner && layer.at(-1) === corner;
    const edge = layer[((isCut ? 0 : unit) + 1) % UNITS];
    return edges.indexOf(edge);
  });
};

const isEven = (order) =>
  order.reduce(
    (count, value, index) =>
      count + order.slice(index + 1).filter((other) => other < value).length,
    0
  ) %
    2 ===
  0;

const getOrders = ({ top, bottom }) => [
  readEdges(top, TOP),
  readEdges(bottom, BOTTOM),
];

const getKeyOfOrders = (state) =>
  getOrders(state)
    .map((order) => order.join(""))
    .join();

const SOLVED_KEY = getKeyOfOrders(SOLVED_STATE);

// How many swaps are left, from each order of the edges. Counted once, back from the end.
const countSwaps = (ends) => {
  const counts = new Map(ends.map((state) => [getKeyOfOrders(state), 0]));
  let states = ends;
  for (let count = 1; states.length > 0; count++) {
    states = states.flatMap((state) =>
      QUARTER_TURNS.flatMap(([x, y]) => {
        const next = turn(state, join(turnBoth(x, y), SWAP_EDGES));
        const key = getKeyOfOrders(next);
        if (counts.has(key)) return [];
        counts.set(key, count);
        return [next];
      })
    );
  }
  return counts;
};

let savedCounts = null;
const getCounts = () =>
  (savedCounts ??= {
    even: countSwaps([SOLVED_STATE]),
    // Two neighbours on top are left for the last algorithm.
    odd: countSwaps(
      QUARTERS.map((units) =>
        turn(SOLVED_STATE, join(turnTop(units), SWAP_ONE_PAIR))
      )
    ),
  });

const getEdgeAt = (layer, side) => getNameOfCode(layer[side * 3]);

const solveSides = (state) => {
  const straight = straighten(state);
  const held = turn(state, turnBoth(...straight));
  if (getKeyOfOrders(held) === SOLVED_KEY) {
    const upper = shortenTurn(held.top.indexOf(TOP[0]));
    const lower = shortenTurn(-held.bottom.indexOf(BOTTOM[0]));
    const turns = [straight[0] + upper, straight[1] + lower].map(shortenTurn);
    return {
      note: {
        id: "sq1Match",
        pieces: ["UF", "DF"].filter((_, index) => turns[index] !== 0),
      },
      moves: turnBoth(...turns),
    };
  }
  const [upper, lower] = getOrders(held);
  const isPairLeft = isEven(upper) !== isEven(lower);
  const counts = getCounts()[isPairLeft ? "odd" : "even"];
  const numLeft = counts.get(getKeyOfOrders(held));
  const isLastPair = isPairLeft && numLeft === 0;
  const moves = isLastPair ? SWAP_ONE_PAIR : SWAP_EDGES;
  const turns = QUARTER_TURNS.find((one) => {
    const next = getKeyOfOrders(turn(held, join(turnBoth(...one), moves)));
    return isLastPair ? next === SOLVED_KEY : counts.get(next) === numLeft - 1;
  });
  const ready = turn(held, turnBoth(...turns));
  const [front, right] = [0, 1];
  return {
    note: {
      id: isLastPair ? "sq1LastPair" : "sq1SwapEdges",
      pieces: [
        getEdgeAt(ready.top, front),
        getEdgeAt(ready.top, right),
        ...(isLastPair
          ? []
          : [getEdgeAt(ready.bottom, front), getEdgeAt(ready.bottom, right)]),
      ],
    },
    moves: join(add(straight, turns), moves),
  };
};

// 7. The middle.

const solveMiddle = () => ({
  note: { id: "sq1FixMiddle", pieces: ["RFB"] },
  moves: FIX_MIDDLE,
});

const PART_SOLVERS = {
  sq1Star: solveStar,
  sq1Shape: solveShape,
  sq1Corners: solveCorners,
  sq1Edges: solveEdges,
  sq1Places: solvePlaces,
  sq1Sides: solveSides,
  sq1Middle: solveMiddle,
};

const countDone = (state) =>
  countStagesInView(wrapState(state), SQUARE1_STAGES);

// No Square-1 needs nearly this many parts.
const MAX_PARTS = 60;

export const solveSquare1State = (
  scrambled,
  lastStage = SQUARE1_STAGES.at(-1).id
) => {
  const numStages = SQUARE1_STAGES.findIndex(({ id }) => id === lastStage) + 1;
  const parts = [];
  let state = scrambled;
  for (;;) {
    const numDone = countDone(state);
    if (numDone >= numStages) return parts;
    if (parts.length === MAX_PARTS) {
      throw new Error("Cannot solve this Square-1");
    }
    const { id } = SQUARE1_STAGES[numDone];
    const part = { stage: id, ...PART_SOLVERS[id](state) };
    parts.push(part);
    state = turn(state, part.moves);
  }
};

export const solveSquare1 = (pieces, lastStage) =>
  solveSquare1State(readState(pieces), lastStage);
