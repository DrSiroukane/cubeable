// Solves a Skewb like the lessons, one part after the other. The words for the notes are
// under the same ids in enSkewb.js.
import {
  countStagesInView,
  sortLetters,
  viewStickers,
} from "../lessons/stages.js";
import { join } from "../lessons/solverTools.js";
import {
  SKEWB_HOLDS,
  nameAfterCorner,
  nameAfterCorners,
  turnSkewb,
} from "./skewbMoves.js";
import {
  FIRST,
  MOVE_CENTRES,
  PUT,
  SIDE_CENTRES,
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

const PART_SOLVERS = {
  skewbStart: solveStart,
  skewbLayer: solveLayer,
  skewbCorners: solveCorners,
  skewbTop: solveTop,
  skewbSides: solveSides,
};

// No Skewb needs nearly this many parts.
const MAX_PARTS = 40;

export const solveSkewbView = (
  scrambled,
  lastStage = SKEWB_STAGES.at(-1).id
) => {
  const numStages = SKEWB_STAGES.findIndex(({ id }) => id === lastStage) + 1;
  const parts = [];
  let view = scrambled;
  for (;;) {
    const numDone = countStagesInView(view, SKEWB_STAGES);
    if (numDone >= numStages) return parts;
    if (parts.length === MAX_PARTS) throw new Error("Cannot solve this Skewb");
    const { id } = SKEWB_STAGES[numDone];
    const part = { stage: id, ...PART_SOLVERS[id](view) };
    parts.push(part);
    view = turnSkewb(view, part.moves);
  }
};

export const solveSkewb = (skewb, lastStage) =>
  solveSkewbView(viewStickers(skewb), lastStage);
