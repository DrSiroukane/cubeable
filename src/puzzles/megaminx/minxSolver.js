// Solves a Megaminx like the lessons, one piece after the other, or two of them together. The
// words for the notes are under the same ids in enMinx.js.
import { countStages } from "../../solvers/stages.js";
import {
  MINX_HOLDS,
  getMinxFaces,
  getSolvedMinx,
  mergeTurns,
  parseAlgorithm,
  sortSides,
  viewMinx,
} from "./minxMoves.js";
import {
  FAST_MEGAMINX_STAGES,
  GREY_FACE,
  LAST_MINX_CORNERS,
  LAST_MINX_EDGES,
  LOWER_EDGES,
  MEGAMINX_STAGES,
  MOVE_TOP_CORNERS,
  MOVE_TOP_EDGES,
  PIECES_OF_SIDES,
  PUT_CORNER,
  PUT_EDGE,
  SIDE_CORNER,
  SIDE_EDGE,
  TOP_CORNERS,
  TOP_EDGES,
  TOP_STAR,
  TWIST_CORNER,
  UPPER_CORNER,
  UPPER_CORNERS,
  UPPER_EDGE,
  UPPER_EDGES,
  WHITE_MINX_CORNERS,
  WHITE_STAR,
} from "./minxStages.js";
import { MINX_SIDES, NUM_TURNS, combineTurns, turnSide } from "./minxTurns.js";

const join = (...parts) => parts.filter(Boolean).join(" ");

export const applyMoves = (minx, moves) =>
  parseAlgorithm(moves).reduce((held, move) => move.makeMove(held), minx);

const HOLDS = ["", "y", "y'", "y2", "y2'"];
const TOP_TURNS = ["", "U", "U'", "U2", "U2'"];
const SUFFIXES = ["", "'", "2", "2'"];

const countTurns = (moves) =>
  parseAlgorithm(moves).reduce((sum, { numTurns }) => sum + numTurns, 0);

// The shortest turns come first, so that they are found first.
const byLength = (one, other) =>
  parseAlgorithm(one).length - parseAlgorithm(other).length ||
  countTurns(one) - countTurns(other);

const HOLDS_WITH_WHITE_BELOW = [...MINX_HOLDS].sort(byLength);

const SOLVED = getSolvedMinx();
const IDS = Object.fromEntries(
  Object.keys(viewMinx(SOLVED)).map((name, id) => [name, id])
);

// Which side the centre of a colour is on.
const getSideOf = (minx, colour) => turnSide(minx[IDS[colour]].turn, colour);

const getPlace = (piece) => sortSides(Object.values(getMinxFaces(piece)));

const findPieceAt = (minx, place) =>
  Object.keys(IDS).find((name) => getPlace(minx[IDS[name]]) === place);

const isHome = (minx, name) => {
  const { turn } = minx[IDS[name]];
  return [...name].every(
    (side) => turnSide(turn, side) === getSideOf(minx, side)
  );
};

// Moves as a way for one piece: { places: which ones it changes, getTurn }.
const WAYS = new Map();
const getWay = (moves) => {
  if (!WAYS.has(moves)) {
    const moved = applyMoves(SOLVED, moves);
    const isCentre = ({ faces }) => Object.keys(faces).length === 1;
    WAYS.set(moves, {
      moves,
      parsed: parseAlgorithm(moves),
      cost: countTurns(moves) + parseAlgorithm(moves).length,
      places: new Set(
        moved
          .filter((piece) => piece.turn !== 0 && !isCentre(piece))
          .map(({ faces }) => sortSides(Object.keys(faces)))
      ),
      // Where it takes each piece from all of its places, as far as somebody asked.
      goals: new Map(),
    });
  }
  return WAYS.get(moves);
};

const TURNS = Array.from({ length: NUM_TURNS }, (_, turn) => turn);

// Where these moves take a piece, for each way in which it can be turned before.
const getGoals = ({ parsed, goals }, name) => {
  if (!goals.has(name)) {
    const letters = [...name];
    const turnOne = (now, move) =>
      move.moves(letters.map((side) => turnSide(now, side)))
        ? combineTurns(now, move.turn)
        : now;
    goals.set(
      name,
      TURNS.map((turn) => parsed.reduce(turnOne, turn))
    );
  }
  return goals.get(name);
};

const isPieceHome = (minx, name, turn) =>
  [...name].every((side) => turnSide(turn, side) === getSideOf(minx, side));

const NOT_FOUND = Infinity;

// The cheapest way to bring one or two pieces home with these moves, while the others that
// are already there stay: { moves, last, cost }. notes: the moves that everybody learns. If
// there are any, one of them comes last. maxCost: more than this is of no use.
const bringHome = (minx, names, { algorithms, notes }, kept, maxCost) => {
  const places = kept.map((other) => getPlace(minx[IDS[other]]));
  const ways = algorithms
    .map(getWay)
    .filter((way) => places.every((place) => !way.places.has(place)))
    .map((way) => ({
      ...way,
      tables: names.map((name) => getGoals(way, name)),
    }));
  // Both pieces in one number.
  const write = (turns) =>
    turns.reduce((key, turn) => key * NUM_TURNS + turn, 0);
  const isDone = (turns) =>
    turns.every((turn, index) => isPieceHome(minx, names[index], turn));
  const start = names.map((name) => minx[IDS[name]].turn);
  const found = new Map([[write(start), { cost: 0, steps: null }]]);
  // Those that cost the same together, the cheapest first.
  const waiting = [[start]];
  for (let cost = 0; cost < waiting.length && cost <= maxCost; cost++) {
    for (const turns of waiting[cost] ?? []) {
      const now = found.get(write(turns));
      if (now.cost < cost) continue;
      if (cost > 0 && isDone(turns)) {
        const steps = [];
        for (let one = now; one.steps; one = one.steps.from) {
          steps.unshift(one.steps.moves);
        }
        return { cost, moves: join(...steps), last: steps.at(-1) };
      }
      for (const way of ways) {
        const next = turns.map((turn, index) => way.tables[index][turn]);
        const nextCost = cost + way.cost;
        const key = write(next);
        if (nextCost >= (found.get(key)?.cost ?? NOT_FOUND)) continue;
        if (notes && !(way.moves in notes) && isDone(next)) continue;
        found.set(key, {
          cost: nextCost,
          steps: { from: now, moves: way.moves },
        });
        (waiting[nextCost] ??= []).push(next);
      }
    }
  }
  return null;
};

const withSuffixes = (names) =>
  names.flatMap((name) => SUFFIXES.map((suffix) => `${name}${suffix}`));

const TURNS_OF_UPPER_HALF = withSuffixes(["U", "F", "R", "BR", "BL", "L"]);

// Out of a gap: a side opens, another one takes the piece away, and the first one closes.
const makeTriggers = (pairs) =>
  pairs.flatMap(([side, free]) =>
    ["", "'"].flatMap((way) =>
      SUFFIXES.map(
        (suffix) => `${side}${way} ${free}${suffix} ${side}${way ? "" : "'"}`
      )
    )
  );

const LOWER_TRIGGERS = makeTriggers([
  ["DR", "F"],
  ["DR", "R"],
  ["DL", "F"],
  ["DL", "L"],
  ["DBR", "R"],
  ["DBR", "BR"],
  ["DBL", "L"],
  ["DBL", "BL"],
  ["B", "BR"],
  ["B", "BL"],
]);

const UPPER_TRIGGERS = makeTriggers(
  ["F", "R", "BR", "BL", "L"].map((side) => [side, "U"])
);

const STAR_TURNS = [
  ...TURNS_OF_UPPER_HALF,
  ...withSuffixes(["DR", "DL", "DBR", "DBL", "B", "D"]),
  ...LOWER_TRIGGERS,
];

const getIdsOf = (note, algorithms) =>
  Object.fromEntries(
    Object.entries(algorithms).map(([from, moves]) => [
      moves,
      `${note}${from[0].toUpperCase()}${from.slice(1)}`,
    ])
  );

// How the pieces of each stage come home. gap: where the piece goes, in front. The notes say
// which of the moves that everybody learns was the last one, and out is for a piece that
// has to come out of a wrong gap first.
const makeGap = (gap, note, turns, algorithms) => ({
  gap,
  algorithms: [...turns, ...Object.values(algorithms)],
  notes: getIdsOf(note, algorithms),
  emptying: Object.values(algorithms).reverse(),
  out: `${note}Out`,
});

const LOWER_WAYS = [...TURNS_OF_UPPER_HALF, ...LOWER_TRIGGERS];
const SIDE_WAYS = [...TURNS_OF_UPPER_HALF, ...UPPER_TRIGGERS];
const UPPER_WAYS = [...withSuffixes(["U"]), ...UPPER_TRIGGERS];

const makeTurns = (names) =>
  Object.fromEntries(withSuffixes(names).map((turn) => [turn, turn]));

const nameAll = (algorithms, id) =>
  Object.fromEntries(Object.values(algorithms).map((moves) => [moves, id]));

const GAPS = {
  minxStar: [
    {
      gap: "DH",
      algorithms: STAR_TURNS,
      notes: nameAll(makeTurns(["DR"]), "minxStarTurn"),
      emptying: [],
    },
  ],
  minxCorners: [makeGap("DHJ", "minxCorner", LOWER_WAYS, PUT_CORNER)],
  minxEdges: [makeGap("HJ", "minxEdge", LOWER_WAYS, PUT_EDGE)],
  minxSides: [
    {
      gap: "FJ",
      algorithms: SIDE_WAYS,
      notes: nameAll(makeTurns(["F"]), "minxSideFirst"),
      emptying: [],
    },
    makeGap("FHJ", "minxSideCorner", SIDE_WAYS, SIDE_CORNER),
    makeGap("FH", "minxSideEdge", SIDE_WAYS, SIDE_EDGE),
  ],
  minxUpper: [makeGap("RFH", "minxUpper", UPPER_WAYS, UPPER_CORNER)],
  minxRing: [makeGap("RF", "minxRing", UPPER_WAYS, UPPER_EDGE)],
};

// The same around a side in front that is turned aside for a moment.
const ASIDE_WAYS = [
  ["F", "F'"],
  ["F2", "F2'"],
  ["F2'", "F2"],
  ["F'", "F"],
].flatMap(([away, back]) =>
  [
    ...withSuffixes(["U"]),
    ...makeTriggers([
      ["R", "U"],
      ["L", "U"],
    ]),
  ].map((moves) => mergeTurns(`${away} ${moves} ${back}`))
);

// The faster way brings a corner home together with the edge beside it.
const makePairGap = (gaps, id, algorithms, emptying) => ({
  gaps,
  algorithms,
  id,
  emptying: [emptying],
  out: `${id}Out`,
});

const FAST_GAPS = {
  minxStar: GAPS.minxStar,
  minxPairs: [
    makePairGap(["DHJ", "HJ"], "minxPair", LOWER_WAYS, PUT_CORNER.right),
  ],
  minxSidePairs: [
    GAPS.minxSides[0],
    makePairGap(
      ["FHJ", "FH"],
      "minxSidePair",
      [...SIDE_WAYS, ...ASIDE_WAYS],
      SIDE_CORNER.right
    ),
  ],
  minxUpperPairs: [
    makePairGap(["RFH", "RF"], "minxUpperPair", UPPER_WAYS, UPPER_CORNER.right),
  ],
};

const PIECES_OF_STAGES = {
  minxStar: WHITE_STAR,
  minxCorners: WHITE_MINX_CORNERS,
  minxEdges: LOWER_EDGES,
  minxSides: PIECES_OF_SIDES,
  minxUpper: UPPER_CORNERS,
  minxRing: UPPER_EDGES,
  minxPairs: [...WHITE_MINX_CORNERS, ...LOWER_EDGES],
  minxSidePairs: PIECES_OF_SIDES,
  minxUpperPairs: [...UPPER_CORNERS, ...UPPER_EDGES],
};

// The piece that belongs to a place, as the Megaminx is held.
const findPieceFor = (minx, place) => {
  const colours = MINX_SIDES.filter((colour) =>
    place.includes(getSideOf(minx, colour))
  );
  return sortSides(colours);
};

const getGaps = ({ gap, gaps = [gap] }) => gaps;

// Which pieces of the earlier stages and of this one have to stay. In front of a gap that is
// still empty, a piece may be right by chance.
const findKept = (minx, allGaps, stage) => {
  const stages = Object.keys(allGaps);
  const own = HOLDS.flatMap((hold) => {
    const held = applyMoves(minx, hold);
    const groups = allGaps[stage].map((one) =>
      getGaps(one).map((gap) => findPieceFor(held, gap))
    );
    const isRight = (group) => group.every((piece) => isHome(held, piece));
    const numRight = groups.findIndex((group) => !isRight(group));
    return (numRight < 0 ? groups : groups.slice(0, numRight)).flat();
  });
  return [
    ...stages
      .slice(0, stages.indexOf(stage))
      .flatMap((id) => PIECES_OF_STAGES[id]),
    ...own,
  ];
};

const areKept = (minx, kept, moves) => {
  const next = applyMoves(minx, moves);
  return kept.every((name) => isHome(next, name));
};

// All that is left are pieces in a wrong gap. The moves that fill a gap also empty it.
const emptyGap = (minx, allGaps, stage, kept) => {
  for (const hold of HOLDS) {
    const held = applyMoves(minx, hold);
    for (const { emptying, out, ...one } of allGaps[stage]) {
      const pieces = getGaps(one)
        .map((gap) => findPieceAt(held, gap))
        .filter(
          (piece) =>
            PIECES_OF_STAGES[stage].includes(piece) && !kept.includes(piece)
        );
      const moves = emptying.find((way) => areKept(held, kept, way));
      if (pieces.length > 0 && moves) {
        return { note: { id: out, pieces }, moves: join(hold, moves) };
      }
    }
  }
  throw new Error(`Cannot do ${stage}`);
};

const fillGap = (allGaps, stage) => (minx) => {
  const kept = findKept(minx, allGaps, stage);
  let best = null;
  for (const hold of HOLDS) {
    const held = applyMoves(minx, hold);
    const findPieces = (one) =>
      getGaps(one).map((gap) => findPieceFor(held, gap));
    // On each side, one after the other.
    const next = allGaps[stage].find((one) =>
      findPieces(one).some((piece) => !isHome(held, piece))
    );
    if (!next) continue;
    const pieces = findPieces(next);
    const costOfHold = hold ? 1 : 0;
    const maxCost = best ? best.cost - costOfHold - 1 : NOT_FOUND;
    const way = bringHome(held, pieces, next, kept, maxCost);
    if (!way) continue;
    const id = next.id ?? next.notes[way.last];
    best = { hold, pieces, way, id, cost: way.cost + costOfHold };
  }
  if (!best) return emptyGap(minx, allGaps, stage, kept);
  return {
    note: { id: best.id, pieces: best.pieces },
    moves: join(best.hold, mergeTurns(best.way.moves)),
  };
};

// The last layer is found by trying: which algorithm comes next, held how, so that the
// fewest are needed.

const isUp = (minx, name) => turnSide(minx[IDS[name]].turn, "U") === "U";

const areUp = (names) => (minx) => names.every((name) => isUp(minx, name));

const areHome = (names) => (minx) => names.every((name) => isHome(minx, name));

const isPlaced = (minx, name) =>
  getPlace(minx[IDS[name]]) ===
  sortSides([...name].map((side) => getSideOf(minx, side)));

const LAST_PIECES = [...TOP_EDGES, ...TOP_CORNERS];

const writeTop = (minx) =>
  LAST_PIECES.map((name) => minx[IDS[name]].turn).join();

// Gives { count, id, moves }: how many algorithms are needed, and the first one of them. If
// it is the only one, the top turns until everything is right.
const tryAlgorithms = (minx, algorithms, isDone, lastTurns = [""]) => {
  const findLastTurn = (held) =>
    lastTurns.find((turn) => isDone(applyMoves(held, turn)));
  const ready = findLastTurn(minx);
  if (ready !== undefined) return { count: 0, id: null, moves: ready };
  const seen = new Set([writeTop(minx)]);
  let ways = [{ next: minx }];
  for (let count = 1; ways.length > 0; count++) {
    const found = [];
    for (const way of ways) {
      for (const hold of HOLDS) {
        for (const [id, algorithm] of Object.entries(algorithms)) {
          const moves = join(hold, algorithm);
          const next = applyMoves(way.next, moves);
          const first = way.first ?? { id, moves };
          const last = findLastTurn(next);
          if (last !== undefined) {
            const isOnly = count === 1;
            return {
              count,
              id: first.id,
              moves: isOnly ? join(moves, last) : first.moves,
            };
          }
          // Held in another way, it is not the same any more.
          const key = `${hold} ${writeTop(next)}`;
          if (!seen.has(key)) found.push({ next, first });
          seen.add(key);
        }
      }
    }
    ways = found;
  }
  throw new Error("Cannot do the last layer");
};

const findWrong = (minx, names, isRight) =>
  names.filter((name) => !isRight(minx, name));

const solveTopStar = (minx) => {
  const pieces = findWrong(minx, TOP_EDGES, isUp);
  const { id, moves } = tryAlgorithms(minx, TOP_STAR, areUp(TOP_EDGES));
  const notes = { apart: "minxStarApart", beside: "minxStarBeside" };
  return {
    note: { id: pieces.length > 2 ? "minxStarFour" : notes[id], pieces },
    moves,
  };
};

const nameByCount = (note, count) => `${note}${count === 1 ? "Once" : "Again"}`;

const solveTopEdges = (minx) => {
  const { count, moves } = tryAlgorithms(
    minx,
    { all: MOVE_TOP_EDGES },
    areHome(TOP_EDGES),
    TOP_TURNS
  );
  const id = count === 0 ? "minxTurnTop" : nameByCount("minxTopEdges", count);
  return { note: { id, pieces: TOP_EDGES }, moves };
};

const solveTopCorners = (minx) => {
  const { count, moves } = tryAlgorithms(
    minx,
    { all: MOVE_TOP_CORNERS },
    (held) => TOP_CORNERS.every((name) => isPlaced(held, name))
  );
  const pieces = findWrong(minx, TOP_CORNERS, isPlaced);
  return { note: { id: nameByCount("minxTopCorners", count), pieces }, moves };
};

const solveFace = (minx) => ({
  note: { id: "minxFaceUp", pieces: findWrong(minx, TOP_CORNERS, isUp) },
  moves: tryAlgorithms(minx, GREY_FACE, areUp(TOP_CORNERS)).moves,
});

const solveLastCorners = (minx) => {
  const { count, moves } = tryAlgorithms(
    minx,
    LAST_MINX_CORNERS,
    areHome(TOP_CORNERS),
    TOP_TURNS
  );
  const id =
    count === 0 ? "minxTurnTop" : nameByCount("minxLastCorners", count);
  return { note: { id, pieces: TOP_CORNERS }, moves };
};

const solveLastEdges = (minx) => {
  const { count, moves } = tryAlgorithms(
    minx,
    LAST_MINX_EDGES,
    areHome(LAST_PIECES)
  );
  const pieces = findWrong(minx, TOP_EDGES, isHome);
  return { note: { id: nameByCount("minxLastEdges", count), pieces }, moves };
};

// All the corners in one part, as everything below is only right again at its end.
const solveTwist = (minx) => {
  const wrong = TOP_CORNERS.filter((name) => !isHome(minx, name));
  const twice = join(TWIST_CORNER, TWIST_CORNER);
  const twistAll = (hold) => {
    let held = applyMoves(minx, hold);
    const steps = [hold];
    let numTurned = 0;
    let waiting = 0;
    const turnTop = (count) =>
      steps.push(["", "U", "U2", "U2'", "U'"][count % 5]);
    for (let count = 0; count < TOP_CORNERS.length; count++) {
      const name = findPieceAt(held, "URF");
      const numTwists = ["U", "R", "F"].indexOf(
        turnSide(held[IDS[name]].turn, "U")
      );
      if (numTwists > 0) {
        turnTop(waiting);
        waiting = 0;
        const moves = TWISTS_OF[numTwists] === 1 ? twice : join(twice, twice);
        steps.push(moves);
        held = applyMoves(held, moves);
      }
      held = applyMoves(held, "U");
      waiting += 1;
      numTurned += 1;
    }
    turnTop(waiting + 5 * numTurned);
    return join(...steps);
  };
  const moves = HOLDS.map(twistAll).sort(byLength)[0];
  return { note: { id: "minxTwistAll", pieces: wrong }, moves };
};

// How often the four moves are done twice, by where the grey sticker of the corner is: on
// the right or in front.
const TWISTS_OF = { 1: 1, 2: 2 };

const makeGapSolvers = (allGaps) =>
  Object.fromEntries(
    Object.keys(allGaps).map((stage) => [stage, fillGap(allGaps, stage)])
  );

const PART_SOLVERS = {
  ...makeGapSolvers(GAPS),
  minxTopStar: solveTopStar,
  minxTopEdges: solveTopEdges,
  minxTopCorners: solveTopCorners,
  minxTwist: solveTwist,
};

const FAST_PART_SOLVERS = {
  ...makeGapSolvers(FAST_GAPS),
  minxTopStar: solveTopStar,
  minxFace: solveFace,
  minxLastCorners: solveLastCorners,
  minxLastEdges: solveLastEdges,
};

// No Megaminx needs nearly this many parts.
const MAX_PARTS = 100;

const isWhiteBelow = (minx) => getSideOf(minx, "D") === "D";

const solveInStages = (
  scrambled,
  stages,
  partSolvers,
  lastStage = stages.at(-1).id
) => {
  const numStages = stages.findIndex(({ id }) => id === lastStage) + 1;
  const parts = [];
  let minx = scrambled;
  for (;;) {
    const numDone = countStages(minx, stages);
    if (numDone >= numStages) return parts;
    if (parts.length === MAX_PARTS)
      throw new Error("Cannot solve this Megaminx");
    const { id } = stages[numDone];
    const part = isWhiteBelow(minx)
      ? partSolvers[id](minx)
      : {
          note: { id: "minxWhiteBelow", pieces: ["D"] },
          moves: HOLDS_WITH_WHITE_BELOW.find((hold) =>
            isWhiteBelow(applyMoves(minx, hold))
          ),
        };
    parts.push({ stage: id, ...part });
    minx = applyMoves(minx, part.moves);
  }
};

export const solveMegaminx = (minx, lastStage) =>
  solveInStages(minx, MEGAMINX_STAGES, PART_SOLVERS, lastStage);

export const solveMegaminxFast = (minx, lastStage) =>
  solveInStages(minx, FAST_MEGAMINX_STAGES, FAST_PART_SOLVERS, lastStage);
