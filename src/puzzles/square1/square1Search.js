// Finds a short way to solve a Square-1, for the computer and for the scrambles. It goes in
// two parts, like the best programs for a 3x3 do: first to the shape of a cube, and then the
// colours without losing that shape. It tries many ways for the first part, and takes the
// first one with a short second part. That is not always the very shortest way.
//
// Turns cost nothing in the search: it counts how often the right half turns over.
import {
  SOLVED_STATE,
  canSlash,
  findFreeTurns,
  isCorner,
  joinMoves,
  turnState,
  writeLayerMove,
} from "./square1Moves.js";
import { getShape } from "./square1Stages.js";

const SLASH = "/";

const listOnce = (layer) =>
  [...layer].filter(
    (code, unit) => !isCorner(code) || unit === 0 || layer[unit - 1] !== code
  );

const isOdd = (order) => {
  let numWrong = 0;
  order.forEach((one, index) => {
    for (const other of order.slice(index + 1)) if (other < one) numWrong++;
  });
  return numWrong % 2 === 1;
};

// The first part. What counts for it is where the corners are, and whether an odd or an even
// number of pieces have changed places. From the wrong one of the two, a cube shape would need
// the parity later.

const getKey = ({ top, bottom }) => {
  const order = [...listOnce(top), ...listOnce(bottom)];
  return `${getShape(top)}${getShape(bottom)}${isOdd(order) ? "-" : "+"}`;
};

const listTurnsOf = ({ top, bottom }) => {
  const lowerTurns = findFreeTurns(bottom, false);
  return findFreeTurns(top).flatMap((upper) =>
    lowerTurns.map((lower) => writeLayerMove([upper, lower]))
  );
};

const slash = (state) => turnState(state, SLASH);

let distances = null;

// How many slashes it takes to a cube shape at least, for every key.
const getDistances = () => {
  if (distances) return distances;
  distances = new Map();
  let states = [SOLVED_STATE];
  for (let distance = 0; states.length > 0; distance++) {
    const next = [];
    for (const state of states) {
      if (distances.has(getKey(state))) continue;
      for (const turn of listTurnsOf(state)) {
        const turned = turnState(state, turn);
        const key = getKey(turned);
        if (distances.has(key)) continue;
        distances.set(key, distance);
        next.push(slash(turned));
      }
    }
    states = next;
  }
  return distances;
};

// The same for a layer however it is turned.
const nameLayer = (layer) =>
  [...layer]
    .map((_, unit) => layer.slice(unit) + layer.slice(0, unit))
    .sort()[0];

// Every way of so many slashes to a cube shape, up to a number of them. Only one of those
// that lead to the same place.
const listWaysToCube = (state, numSlashes, maxWays) => {
  const known = getDistances();
  const ways = [];
  const seen = new Set();
  const search = (current, moves, numLeft) => {
    if (numLeft === 0) {
      ways.push({ state: current, moves });
      return;
    }
    for (const turn of listTurnsOf(current)) {
      // Two slashes without a turn between them are none.
      if (turn === "(0,0)" && moves.length > 0) continue;
      const next = slash(turnState(current, turn));
      if (known.get(getKey(next)) >= numLeft) continue;
      const name = `${numLeft}${nameLayer(next.top)}${nameLayer(next.bottom)}`;
      if (seen.has(name)) continue;
      seen.add(name);
      search(next, [...moves, turn, SLASH], numLeft - 1);
      if (ways.length >= maxWays) return;
    }
  };
  if (known.get(getKey(state)) <= numSlashes) search(state, [], numSlashes);
  return ways;
};

// The second part. In a cube shape, a layer has its edges at the units 0, 3, 6 and 9, which
// is straight, or it is one unit further. A slash keeps the shape if exactly one of the
// layers is straight. So there are two ways to hold it: with the upper one straight, or the
// lower one.
//
// Each order of the eight corners, and of the eight edges, has a number. The first four are
// those of the upper layer, from the cut in front to the right.

const NUM_PIECES = 8;
const NUM_ORDERS = 40320;
const QUARTERS = [0, 1, 2, 3];

const toNumber = (order) =>
  order.reduce((number, one, index) => {
    let numSmaller = 0;
    for (let next = index + 1; next < NUM_PIECES; next++) {
      if (order[next] < one) numSmaller++;
    }
    return number * (NUM_PIECES - index) + numSmaller;
  }, 0);

const toOrder = (number) => {
  const digits = [];
  for (let base = 1, rest = number; base <= NUM_PIECES; base++) {
    digits.unshift(rest % base);
    rest = Math.floor(rest / base);
  }
  const left = QUARTERS.concat(QUARTERS.map((index) => index + 4));
  return digits.map((digit) => left.splice(digit, 1)[0]);
};

// Which old place each new one gets its piece from.
const UPPER_ON = [1, 2, 3, 0, 4, 5, 6, 7];
const UPPER_BACK = [3, 0, 1, 2, 4, 5, 6, 7];
const LOWER_ON = [0, 1, 2, 3, 7, 4, 5, 6];
const LOWER_BACK = [0, 1, 2, 3, 5, 6, 7, 4];
const TURNED_OVER = [5, 4, 2, 3, 1, 0, 6, 7];

const change = (order, places) => places.map((place) => order[place]);

// What it takes to hold it the other way: both layers one unit further, or back. Only the
// edges get another place in the order by that.
const HOLDS = [
  {
    units: 1,
    edges: change(UPPER_ON, LOWER_ON),
    // From here to straight, and from straight to here.
    toStraight: [0, 1],
    edgesToStraight: LOWER_ON,
    edgesFromStraight: LOWER_BACK,
  },
  {
    units: -1,
    edges: change(UPPER_BACK, LOWER_BACK),
    toStraight: [-1, 0],
    edgesToStraight: UPPER_BACK,
    edgesFromStraight: UPPER_ON,
  },
];

const makeTable = (places) => {
  const table = new Uint16Array(NUM_ORDERS);
  for (let number = 0; number < NUM_ORDERS; number++) {
    table[number] = toNumber(change(toOrder(number), places));
  }
  return table;
};

const UNKNOWN = 100;

const makeTables = () => {
  const upper = makeTable(UPPER_ON);
  const lower = makeTable(LOWER_ON);
  const over = makeTable(TURNED_OVER);
  const otherHold = HOLDS.map(({ edges }) => makeTable(edges));

  const listQuarters = (number) => {
    const numbers = [];
    for (let row = 0, first = number; row < 4; row++, first = upper[first]) {
      for (let count = 0, one = first; count < 4; count++, one = lower[one]) {
        numbers.push(one);
      }
    }
    return numbers;
  };

  // How many slashes it takes at least, with only the corners or only the edges. Turning
  // the layers changes nothing about that. listTurned: every place after turns.
  const measure = (starts, listTurned, numPlaces) => {
    const slashes = new Uint8Array(numPlaces * 2).fill(UNKNOWN);
    let places = starts;
    for (let count = 0; places.length > 0; count++) {
      const next = [];
      for (const [number, hold, flipped] of places) {
        const index = flipped * numPlaces + hold * NUM_ORDERS + number;
        if (slashes[index] !== UNKNOWN) continue;
        for (const [turned, held] of listTurned(number, hold)) {
          slashes[flipped * numPlaces + held * NUM_ORDERS + turned] = count;
          next.push([over[turned], held, 1 - flipped]);
        }
      }
      places = next;
    }
    return slashes;
  };

  const straight = toNumber([0, 1, 2, 3, 4, 5, 6, 7]);
  const solvedEdges = HOLDS.map(({ edgesFromStraight }) =>
    toNumber(edgesFromStraight)
  );
  return {
    upper,
    lower,
    over,
    otherHold,
    corners: measure(
      [[straight, 0, 0]],
      (number) => listQuarters(number).map((turned) => [turned, 0]),
      NUM_ORDERS
    ),
    edges: measure(
      [[solvedEdges[0], 0, 0]],
      (number, hold) => [
        ...listQuarters(number).map((turned) => [turned, hold]),
        ...listQuarters(otherHold[hold][number]).map((turned) => [
          turned,
          1 - hold,
        ]),
      ],
      2 * NUM_ORDERS
    ),
    straight,
    solvedEdges,
  };
};

let tables = null;

const readOrders = ({ top, bottom }) => {
  const both = [...listOnce(top), ...listOnce(bottom)];
  const first = [SOLVED_STATE.top, SOLVED_STATE.bottom].flatMap(listOnce);
  const read = (isOfKind) => {
    const solved = first.filter(isOfKind);
    return toNumber(both.filter(isOfKind).map((code) => solved.indexOf(code)));
  };
  return [read(isCorner), read((code) => !isCorner(code))];
};

const isStraight = (layer) => !isCorner(layer[0]);

// The turn before, if both layers are straight or none is.
const holdForSlash = (state) => {
  const [upper, lower] = [state.top, state.bottom].map(isStraight);
  if (upper !== lower) return { state, turn: "(0,0)" };
  const turn = upper ? "(1,0)" : "(-1,0)";
  return { state: turnState(state, turn), turn };
};

// The colours with so many slashes, or null. state: in a cube shape.
const findColours = (state, numSlashes) => {
  tables ??= makeTables();
  const { upper, lower, over, otherHold, straight, solvedEdges } = tables;
  const { corners: ofCorners, edges: ofEdges } = tables;
  const { state: held, turn } = holdForSlash(state);
  const [firstCorners, firstEdges] = readOrders(held);
  const firstHold = isStraight(held.top) ? 0 : 1;

  const finish = (corners, edges, hold) => {
    let [c, e] = [corners, edges];
    for (let up = 0; up < 4; up++) {
      for (let low = 0; low < 4; low++) {
        if (c === straight && e === solvedEdges[hold]) {
          const [x, y] = HOLDS[hold].toStraight;
          return [writeLayerMove([3 * up + x, 3 * low + y])];
        }
        [c, e] = [lower[c], lower[e]];
      }
      [c, e] = [upper[c], upper[e]];
    }
    return null;
  };

  const isTooFar = (corners, edges, hold, flipped, numLeft) =>
    ofCorners[flipped * NUM_ORDERS + corners] > numLeft ||
    ofEdges[(2 * flipped + hold) * NUM_ORDERS + edges] > numLeft;

  const search = (corners, edges, hold, flipped, numLeft, isFirst) => {
    if (numLeft === 0) return finish(corners, edges, hold);
    for (let changes = 0; changes < 2; changes++) {
      const nextHold = changes ? 1 - hold : hold;
      const units = changes ? HOLDS[hold].units : 0;
      let [c, e] = [corners, changes ? otherHold[hold][edges] : edges];
      for (let up = 0; up < 4; up++) {
        for (let low = 0; low < 4; low++) {
          const isNothing = !isFirst && !changes && !up && !low;
          const [nextC, nextE] = [over[c], over[e]];
          if (
            !isNothing &&
            !isTooFar(nextC, nextE, nextHold, 1 - flipped, numLeft - 1)
          ) {
            const rest = search(
              nextC,
              nextE,
              nextHold,
              1 - flipped,
              numLeft - 1,
              false
            );
            if (rest) {
              const moved = writeLayerMove([3 * up + units, 3 * low + units]);
              return [moved, SLASH, ...rest];
            }
          }
          [c, e] = [lower[c], lower[e]];
        }
        [c, e] = [upper[c], upper[e]];
      }
    }
    return null;
  };

  const flipped = state.isFlipped ? 1 : 0;
  if (isTooFar(firstCorners, firstEdges, firstHold, flipped, numSlashes)) {
    return null;
  }
  const moves = search(
    firstCorners,
    firstEdges,
    firstHold,
    flipped,
    numSlashes,
    true
  );
  return moves && [turn, ...moves];
};

// More ways would take longer, and hardly ever save a slash.
const MAX_WAYS = 60;
const MAX_MORE_SLASHES = 2;
const MAX_SLASHES = 30;

// The shortest way that has at most so many slashes, or null.
const findWay = (state, maxSlashes = MAX_SLASHES) => {
  const nearest = getDistances().get(getKey(state));
  const ways = Array.from({ length: MAX_MORE_SLASHES + 1 }, () => null);
  for (let numSlashes = nearest; numSlashes <= maxSlashes; numSlashes++) {
    // Each slash turns the middle layer over, so only every second number is possible.
    if (numSlashes % 2 !== Number(state.isFlipped)) continue;
    for (let more = 0; more <= MAX_MORE_SLASHES; more++) {
      const numFirst = nearest + more;
      if (numFirst > numSlashes) break;
      ways[more] ??= listWaysToCube(state, numFirst, MAX_WAYS);
      for (const way of ways[more]) {
        const colours = findColours(way.state, numSlashes - numFirst);
        if (colours) return joinMoves([...way.moves, ...colours]).join(" ");
      }
    }
  }
  return null;
};

export const findShortWay = (state) => {
  if (!canSlash(state)) {
    const [turn] = listTurnsOf(state);
    const way = findShortWay(turnState(state, turn));
    return joinMoves([turn, ...way.split(" ").filter(Boolean)]).join(" ");
  }
  const way = findWay(state);
  if (way === null) throw new Error("Cannot solve this Square-1");
  return way;
};

// Whether it can be solved with so few slashes.
export const isNear = (state, maxSlashes) =>
  findWay(state, maxSlashes) !== null;
