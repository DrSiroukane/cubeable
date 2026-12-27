// The shortest way to a finished white side of a Skewb, with the right colours around it.
import { SKEWB_HOLDS, turnSkewb } from "./skewbMoves.js";
import { SKEWB_TURNS, getSpot, makeSpotsAfter } from "./skewbSearch.js";
import { WHITE_SIDE } from "./skewbStages.js";

const WHITE = "D";

const SOLVED = Object.fromEntries(
  WHITE_SIDE.map((name) => [
    name,
    Object.fromEntries([...name].map((face) => [face, face])),
  ])
);

// Where the white stickers are. That is enough to know everything about their pieces.
const readSpots = (view) =>
  WHITE_SIDE.map((name) =>
    getSpot(view[name][WHITE], Object.values(view[name]))
  );

let goals = null;
let spotsAfter = null;

// view: as viewStickers gives it. Gives the turns, for the way it is held now. The side can
// be anywhere in the end.
export const findWhiteSide = (view) => {
  goals ??= new Set(
    SKEWB_HOLDS.map((hold) => readSpots(turnSkewb(SOLVED, hold)).join())
  );
  spotsAfter ??= SKEWB_TURNS.map(makeSpotsAfter);
  const start = readSpots(view);
  const seen = new Set([start.join()]);
  // It grows while it is read. The ones with fewer turns come first.
  const ways = [{ spots: start, turn: null, from: null }];
  for (const way of ways) {
    if (goals.has(way.spots.join())) {
      const moves = [];
      for (let step = way; step.from; step = step.from) {
        moves.unshift(SKEWB_TURNS[step.turn]);
      }
      return moves;
    }
    spotsAfter.forEach((after, turn) => {
      const spots = way.spots.map((spot) => after.get(spot) ?? spot);
      const key = spots.join();
      if (seen.has(key)) return;
      seen.add(key);
      ways.push({ spots, turn, from: way });
    });
  }
  throw new Error("Cannot solve this Skewb");
};
