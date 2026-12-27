// Solves a Square-1 like the lessons, one part after the other. The words for the notes are
// under the same ids in enSquare1.js.
import { countStagesInView } from "../../solvers/stages.js";
import {
  SOLVED_STATE,
  UNITS,
  findFreeTurns,
  getCodeOfName,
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
  CHANGE_TWO_NEIGHBOURS,
  FAST_SQUARE1_STAGES,
  FIX_MIDDLE,
  MOVE_THREE_EDGES,
  SHAPE_CASES,
  SMALL_TURN,
  SMALL_TURN_BACK,
  SQUARE1_CORNERS,
  SQUARE1_STAGES,
  SWAP_ACROSS,
  SWAP_BOTH_CORNERS,
  SWAP_EDGES,
  SWAP_LOWER_CORNERS,
  SWAP_NONE_BELOW,
  SWAP_NONE_ON_TOP,
  SWAP_ONE_PAIR,
  SWAP_OPPOSITE_EDGES,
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

const FAST_EDGE_STEPS = [
  ...EDGE_STEPS,
  { id: "sq1TwoNeighbours", moves: CHANGE_TWO_NEIGHBOURS, cost: 4 },
];

const solveEdgesWith = (steps) => (state) => {
  const straight = straighten(state);
  const [{ id, moves, turns, before, after }] = findSteps(
    turn(state, turnBoth(...straight)),
    steps,
    ({ bottom }) => [...bottom].every(isWhite),
    ({ top, bottom }) =>
      [top, bottom]
        .map((layer) => getSmallest(readColours(layer, isEdge)))
        .join()
  );
  const pieces = getChanged(before, after);
  // The moves for two pairs also help when only one of the four edges has the wrong colour.
  const isOnlyPart =
    id === "sq1TwoEdges" &&
    pieces.some(
      (name) =>
        name.startsWith("D") !== before.top.includes(getCodeOfName(name))
    );
  return {
    note: { id: isOnlyPart ? "sq1AcrossFirst" : id, pieces },
    moves: join(add(straight, turns), moves),
  };
};

// 5. The corners to their final places.

const { top: TOP, bottom: BOTTOM } = SOLVED_STATE;

const readPieces = (layer, isOfKind) => [
  ...new Set([...layer].filter(isOfKind)),
];

// The names of the pieces that some moves bring to another place.
const getMoved = (before, after, isOfKind) =>
  [...new Set(before.top + before.bottom)]
    .filter(isOfKind)
    .filter(
      (code) =>
        (before.top + before.bottom).indexOf(code) !==
        (after.top + after.bottom).indexOf(code)
    )
    .map(getNameOfCode);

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

// The faster way: both layers at once.

const CORNER_STEPS = [
  { id: "sq1BothPairs", moves: SWAP_BOTH_CORNERS, cost: 4 },
  { id: "sq1NoPairs", moves: SWAP_ACROSS, cost: 3 },
  { id: "sq1NoneOnTop", moves: SWAP_NONE_ON_TOP, cost: 5 },
  { id: "sq1NoneBelow", moves: SWAP_NONE_BELOW, cost: 5 },
  { id: UPPER.id, moves: SWAP_UPPER_CORNERS, cost: 6 },
  { id: LOWER.id, moves: SWAP_LOWER_CORNERS, cost: 6 },
];

const countPairs = ({ solved, get }, state) => {
  const corners = readPieces(get(state), isCorner);
  return corners.filter((code, index) =>
    isPair(solved, code, corners[(index + 1) % corners.length])
  ).length;
};

// The order of the corners, wherever the layers are turned.
const getKeyOfCorners = (state) =>
  [UPPER, LOWER]
    .map(({ get }) => getSmallest(readPieces(get(state), isCorner).join("")))
    .join();

const solveBothCorners = (state) => {
  const straight = straighten(state);
  const held = turn(state, turnBoth(...straight));
  const [{ id, moves, turns }] = findSteps(
    held,
    CORNER_STEPS,
    (one) => isInOrder(UPPER, one) && isInOrder(LOWER, one),
    getKeyOfCorners
  );
  // With no pair in only one of the layers, the moves for both of them come twice.
  const isTwice =
    id === "sq1BothPairs" &&
    [UPPER, LOWER].some((layer) => countPairs(layer, held) === 0);
  const ready = turn(held, turnBoth(...turns));
  const pieces = getMoved(ready, turn(ready, moves), isCorner);
  return {
    note: { id: isTwice ? "sq1PairsTwice" : id, moves, pieces },
    moves: join(add(straight, turns), moves),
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

const getKeyOfOrders = (orders) => orders.map((order) => order.join("")).join();

const readKey = (state) => getKeyOfOrders(getOrders(state));

const SOLVED_KEY = readKey(SOLVED_STATE);

const SIDE_STEPS = [{ id: "sq1SwapEdges", moves: SWAP_EDGES, cost: 4 }];
const FAST_SIDE_STEPS = [
  ...SIDE_STEPS,
  { id: "sq1SwapOpposite", moves: SWAP_OPPOSITE_EDGES, cost: 3 },
  { id: "sq1ThreeEdges", moves: MOVE_THREE_EDGES, cost: 5 },
];
const COST_OF_LAST_PAIR = 13;

const SOLVED_ORDERS = getOrders(SOLVED_STATE);

// Where each edge goes that starts in a certain place.
const findWays = (state) =>
  getOrders(state).map((order, layer) =>
    SOLVED_ORDERS[layer].map((edge) => order.indexOf(edge))
  );

// How many / are left, from each order of the edges. Counted back from the end.
const countSlashes = (steps) => {
  const ways = steps.flatMap(({ moves, cost }) =>
    QUARTER_TURNS.map((turns) => ({
      cost,
      to: findWays(turn(SOLVED_STATE, join(turnBoth(...turns), moves))),
    }))
  );
  const counts = new Map();
  // At each number of / the orders that need so many. Two neighbours on top are left for the
  // last algorithm.
  const byCount = [[getOrders(SOLVED_STATE)]];
  byCount[COST_OF_LAST_PAIR] = QUARTERS.map((units) =>
    getOrders(turn(SOLVED_STATE, join(turnTop(units), SWAP_ONE_PAIR)))
  );
  for (let count = 0; count < byCount.length; count++) {
    for (const orders of byCount[count] ?? []) {
      const key = getKeyOfOrders(orders);
      if (counts.has(key)) continue;
      counts.set(key, count);
      for (const { cost, to } of ways) {
        const before = orders.map((order, layer) =>
          to[layer].map((index) => order[index])
        );
        (byCount[count + cost] ??= []).push(before);
      }
    }
  }
  return counts;
};

const getMatch = (straight, held) => {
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
};

const solveSidesWith = (steps) => {
  let counts = null;
  return (state) => {
    const straight = straighten(state);
    const held = turn(state, turnBoth(...straight));
    const key = readKey(held);
    if (key === SOLVED_KEY) return getMatch(straight, held);
    counts ??= countSlashes(steps);
    const numLeft = counts.get(key);
    const [upper, lower] = getOrders(held);
    const isPairLeft = isEven(upper) !== isEven(lower);
    const isLastPair = isPairLeft && numLeft === COST_OF_LAST_PAIR;
    const { id, moves, turns } = (
      isLastPair ? [{ id: "sq1LastPair", moves: SWAP_ONE_PAIR }] : steps
    )
      .flatMap((step) => QUARTER_TURNS.map((one) => ({ ...step, turns: one })))
      .find((step) => {
        const next = readKey(
          turn(held, join(turnBoth(...step.turns), step.moves))
        );
        return isLastPair
          ? next === SOLVED_KEY
          : counts.get(next) === numLeft - step.cost;
      });
    const ready = turn(held, turnBoth(...turns));
    return {
      note: { id, pieces: getMoved(ready, turn(ready, moves), isEdge) },
      moves: join(add(straight, turns), moves),
    };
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
  sq1Edges: solveEdgesWith(EDGE_STEPS),
  sq1Places: solvePlaces,
  sq1Sides: solveSidesWith(SIDE_STEPS),
  sq1Middle: solveMiddle,
  sq1Colours: solveEdgesWith(FAST_EDGE_STEPS),
  sq1BothCorners: solveBothCorners,
  sq1BothEdges: solveSidesWith(FAST_SIDE_STEPS),
};

// No Square-1 needs nearly this many parts.
const MAX_PARTS = 60;

export const solveSquare1State = (
  scrambled,
  lastStage,
  stages = SQUARE1_STAGES
) => {
  const last = lastStage ?? stages.at(-1).id;
  const numStages = stages.findIndex(({ id }) => id === last) + 1;
  const parts = [];
  let state = scrambled;
  for (;;) {
    const numDone = countStagesInView(wrapState(state), stages);
    if (numDone >= numStages) return parts;
    if (parts.length === MAX_PARTS) {
      throw new Error("Cannot solve this Square-1");
    }
    const { id } = stages[numDone];
    const part = { stage: id, ...PART_SOLVERS[id](state) };
    parts.push(part);
    state = turn(state, part.moves);
  }
};

export const solveSquare1 = (pieces, lastStage) =>
  solveSquare1State(readState(pieces), lastStage);

export const solveSquare1Fast = (pieces, lastStage) =>
  solveSquare1State(readState(pieces), lastStage, FAST_SQUARE1_STAGES);
