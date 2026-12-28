// Solves a Skewb like the lessons, one part after the other: the way for beginners, and the
// faster one. The words for the notes are
// under the same ids in enSkewb.js.
import {
  countStagesInView,
  sortLetters,
  viewStickers,
} from "../../solvers/stages.js";
import { join } from "../../solvers/solverTools.js";
import {
  SKEWB_HOLDS,
  getSolvedSkewb,
  nameAfterCorner,
  nameAfterCorners,
  turnSkewb,
} from "./skewbMoves.js";
import {
  FAST_SKEWB_STAGES,
  FIRST,
  LAST_CENTRES,
  LAST_CORNERS,
  MOVE_CENTRES,
  PUT,
  SIDE_CENTRES,
  SKEWB_CENTRES,
  SKEWB_STAGES,
  TURN_CORNERS,
  WHITE_SKEWB_CORNERS,
  YELLOW_SKEWB_CORNERS,
  findBesideWhite,
  isRight,
} from "./skewbStages.js";

const countMoves = (moves) => moves.split(" ").filter(Boolean).length;

const byLength = (one, other) => countMoves(one) - countMoves(other);

// "x x" is half a turn, and "x y2" is also a way to hold it. The shortest ones come first.
const HOLDS = [...SKEWB_HOLDS].sort(byLength);
const HOLDS_ON_TABLE = ["", "y", "y'", "y2"];

// Like a wheel, after bringing yellow to the front.
const HOLDS_LIKE_WHEEL = ["", "x'"].flatMap((first) =>
  ["", "z", "z'", "z2"].map((second) => join(first, second))
);

// Around white and yellow, after bringing them to the sides.
const HOLDS_ASIDE = ["", "y", "z"].flatMap((first) =>
  ["", "x", "x'", "x2"].map((second) => join(first, second))
);

const findHold = (view, isHeldRight, holds = HOLDS) =>
  holds.find((hold) => isHeldRight(turnSkewb(view, hold)));

const getPlace = (stickers) => sortLetters(Object.values(stickers));

const findPieceAt = (view, place) =>
  Object.keys(view).find((name) => getPlace(view[name]) === place);

const isWhiteBelow = (view) => view.D.D === "D";

// Turning the top from the left or from the right brings a white corner down, but not
// always the first time.
const findFirstWay = (view) => {
  const below = findHold(view, isWhiteBelow);
  const ways = [below];
  for (;;) {
    const way = ways.shift();
    const [first] = findBesideWhite(turnSkewb(view, way));
    if (first) return { note: { pieces: ["D", first] }, moves: way };
    HOLDS_ON_TABLE.forEach((hold) =>
      Object.values(FIRST).forEach((turn) => ways.push(join(way, hold, turn)))
    );
  }
};

const solveStart = (view) => {
  const { note, moves } = findFirstWay(view);
  return { note: { id: "skewbFirst", ...note }, moves };
};

const NOTES_OF_PUT = {
  front: "skewbFromFront",
  right: "skewbFromRight",
  left: "skewbFromLeft",
  back: "skewbFromBack",
};

// The white corners that are right together with this one.
const findRightWith = (view, corner) =>
  WHITE_SKEWB_CORNERS.filter(isRight(nameAfterCorner(view, corner)));

// A gap is held in front, and three moves bring a corner there or take one out. The other
// corners below stay.
const solveLayer = (view) => {
  const [best] = findBesideWhite(view).sort(
    (one, other) =>
      findRightWith(view, other).length - findRightWith(view, one).length
  );
  const done = findRightWith(view, best);
  let ways = [
    { view, moves: findHold(view, isWhiteBelow), id: null, isFirst: true },
  ];
  for (;;) {
    ways = ways.flatMap((way) =>
      HOLDS_ON_TABLE.flatMap((hold) => {
        const held = turnSkewb(
          way.isFirst ? turnSkewb(view, way.moves) : way.view,
          hold
        );
        if (done.includes(findPieceAt(held, "DRF"))) return [];
        return Object.entries(PUT).map(([from, algorithm]) => ({
          view: turnSkewb(held, algorithm),
          // Only the first three moves, as the others are the next part.
          moves: way.isFirst ? join(way.moves, hold, algorithm) : way.moves,
          id: way.isFirst ? NOTES_OF_PUT[from] : "skewbOut",
          isFirst: false,
        }));
      })
    );
    // Otherwise it would look for a corner forever.
    if (ways.length === 0) throw new Error("No white corner is missing");
    const [found] = ways
      .filter((way) => findRightWith(way.view, best).length > done.length)
      .sort((one, other) => byLength(one.moves, other.moves));
    if (found) {
      const pieces = findRightWith(found.view, best).filter(
        (name) => !done.includes(name)
      );
      return { note: { id: found.id, pieces }, moves: found.moves };
    }
  }
};

const isYellowInFront = (view) =>
  WHITE_SKEWB_CORNERS.every((name) => view[name].D === "B");

// Yellow on top at the upper left, and on the right at the lower right.
const areCornersReady = (view) =>
  isYellowInFront(view) &&
  view[findPieceAt(view, "ULF")].U === "U" &&
  view[findPieceAt(view, "DRF")].U === "R";

const solveCorners = (view) => ({
  note: {
    id: "skewbTurnCorners",
    pieces: YELLOW_SKEWB_CORNERS.filter(
      (name) => !isRight(nameAfterCorners(view))(name)
    ),
  },
  moves: join(
    findHold(view, areCornersReady, [...HOLDS_LIKE_WHEEL, ...HOLDS]),
    TURN_CORNERS
  ),
});

const solveTop = (view) => ({
  note: { id: "skewbTopCentre", pieces: ["U"] },
  moves: join(
    findHold(view, (held) => isYellowInFront(held) && held.U.U === "U", [
      ...HOLDS_LIKE_WHEEL,
      ...HOLDS,
    ]),
    MOVE_CENTRES
  ),
});

const areAllRight = (view) =>
  Object.keys(view).every(isRight(nameAfterCorners(view)));

const isWhiteAside = (view) =>
  WHITE_SKEWB_CORNERS.every((name) => "LR".includes(view[name].D)) &&
  new Set(WHITE_SKEWB_CORNERS.map((name) => view[name].D)).size === 1;

const solveSides = (view) => {
  const wrong = SIDE_CENTRES.filter(
    (name) => !isRight(nameAfterCorners(view))(name)
  );
  const isOneRight = wrong.length < SIDE_CENTRES.length;
  const hold = findHold(
    view,
    (held) =>
      isWhiteAside(held) &&
      (!isOneRight || areAllRight(turnSkewb(held, MOVE_CENTRES))),
    [...HOLDS_ASIDE, ...HOLDS]
  );
  return {
    note: {
      id: isOneRight ? "skewbSideCentres" : "skewbNoneRight",
      pieces: wrong,
    },
    moves: join(hold, MOVE_CENTRES),
  };
};

// All the yellow corners at once. White stays below.
const solveTwist = (view) => {
  const isWhiteSideBelow = (held) =>
    WHITE_SKEWB_CORNERS.every((name) => held[name].D === "D");
  const wrong = YELLOW_SKEWB_CORNERS.filter(
    (name) => !isRight(nameAfterCorners(view))(name)
  );
  const isTwice = wrong.length === 2;
  const algorithm = isTwice ? LAST_CORNERS.two : LAST_CORNERS.four;
  const areCornersRight = (held) =>
    YELLOW_SKEWB_CORNERS.every(isRight(nameAfterCorners(held)));
  const hold = findHold(
    view,
    (held) =>
      isWhiteSideBelow(held) && areCornersRight(turnSkewb(held, algorithm)),
    [...HOLDS_ON_TABLE, ...HOLDS]
  );
  return {
    note: { id: isTwice ? "skewbTwistTwo" : "skewbTwistFour", pieces: wrong },
    moves: join(hold, algorithm),
  };
};

// For the last five centres, only this counts: from where to where moves take the centres,
// seen from the corners around them. { U: "F", ... } for the one on top that then is between
// the corners that were in front.
const findWays = (moves) => {
  const turned = nameAfterCorners(
    turnSkewb(viewStickers(getSolvedSkewb()), moves)
  );
  return Object.fromEntries(
    SKEWB_CENTRES.map((face) => [face, turned[face][face]])
  );
};

const writeWays = (ways) => SKEWB_CENTRES.map((face) => ways[face]).join("");

const NOTES_OF_CENTRES = {
  overTop: "skewbRow",
  aroundRight: "skewbRow",
  aroundLeft: "skewbRow",
  swapFront: "skewbSwapFront",
  swapRight: "skewbSwapRight",
};

// hold: all that is done before the first turn.
const listWays = (note, algorithm, holds) =>
  holds.map((first) => {
    const moves = join(first, algorithm);
    const hold = moves.slice(0, moves.search(/[ULRB]/)).trim();
    return { note, hold, moves, ways: findWays(moves) };
  });

// Only made when somebody needs it. First as the lessons hold it, with white below.
let centreMoves = null;
const getCentreMoves = () => {
  centreMoves ??= [HOLDS_ON_TABLE, HOLDS].flatMap((holds) =>
    Object.entries(LAST_CENTRES).flatMap(([name, algorithm]) =>
      listWays(NOTES_OF_CENTRES[name], algorithm, holds)
    )
  );
  return centreMoves;
};

// Where each centre has to go.
const findGoals = (view) => {
  const named = nameAfterCorners(view);
  const places = Object.fromEntries(
    SKEWB_CENTRES.map((name) => [named[name][name], view[name][name]])
  );
  return Object.fromEntries(
    SKEWB_CENTRES.map((name) => [view[name][name], places[name]])
  );
};

const getSolved = (goals) =>
  SKEWB_CENTRES.filter((face) => goals[face] === face);

// The goals after such moves.
const moveGoals = (goals, { ways }) =>
  Object.fromEntries(SKEWB_CENTRES.map((face) => [ways[face], goals[face]]));

const findCentreMoves = (goals) => {
  const wanted = writeWays(goals);
  return getCentreMoves().find(({ ways }) => writeWays(ways) === wanted);
};

// When one algorithm is not enough, two are. The first one keeps white where it is.
const findFirstOfTwo = (view, goals) => {
  const white = view.D.D;
  const ways = getCentreMoves()
    .map((way) => ({ ...way, next: moveGoals(goals, way) }))
    .filter(({ ways, next }) => ways[white] === white && findCentreMoves(next));
  const isRow = ({ note }) => note === "skewbRow";
  // Only white and one side are right.
  const right = getSolved(goals);
  if (right.length === 2 && !right.includes(view.U.U)) {
    return ways.find(
      ({ note, hold }) =>
        note === "skewbSwapFront" && findGoals(turnSkewb(view, hold)).F === "F"
    );
  }
  const bringsTopToFront = ({ hold }) =>
    findGoals(turnSkewb(view, hold)).U === "F";
  const rows = ways
    .filter(isRow)
    .sort(
      (one, other) => getSolved(other.next).length - getSolved(one.next).length
    );
  return rows.find(bringsTopToFront) ?? { ...rows[0], isOpposite: true };
};

const solveFive = (view) => {
  const goals = findGoals(view);
  const pieces = SKEWB_CENTRES.filter((name) => {
    const face = view[name][name];
    return goals[face] !== face;
  });
  const last = findCentreMoves(goals);
  if (last) return { note: { id: last.note, pieces }, moves: last.moves };
  const { note, moves, isOpposite } = findFirstOfTwo(view, goals);
  const id = isOpposite ? "skewbOpposite" : "skewbOneMore";
  return {
    note: { id: note === "skewbRow" ? id : "skewbSwapTwice", pieces },
    moves,
  };
};

const PART_SOLVERS = {
  skewbStart: solveStart,
  skewbLayer: solveLayer,
  skewbCorners: solveCorners,
  skewbTop: solveTop,
  skewbSides: solveSides,
  skewbTwist: solveTwist,
  skewbFive: solveFive,
};

// No Skewb needs nearly this many parts.
const MAX_PARTS = 40;

const solveInStages = (scrambled, stages, lastStage = stages.at(-1).id) => {
  const numStages = stages.findIndex(({ id }) => id === lastStage) + 1;
  const parts = [];
  let view = scrambled;
  for (;;) {
    const numDone = countStagesInView(view, stages);
    if (numDone >= numStages) return parts;
    if (parts.length === MAX_PARTS) throw new Error("Cannot solve this Skewb");
    const { id } = stages[numDone];
    const part = { stage: id, ...PART_SOLVERS[id](view) };
    parts.push(part);
    view = turnSkewb(view, part.moves);
  }
};

export const solveSkewbView = (view, lastStage) =>
  solveInStages(view, SKEWB_STAGES, lastStage);

export const solveSkewbFast = (skewb, lastStage) =>
  solveInStages(viewStickers(skewb), FAST_SKEWB_STAGES, lastStage);

export const solveSkewb = (skewb, lastStage) =>
  solveSkewbView(viewStickers(skewb), lastStage);
