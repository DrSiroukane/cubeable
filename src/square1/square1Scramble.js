// Scrambles for a real Square-1 like at a competition: any position is as likely as any
// other, if / goes there. Hold it with yellow on top and red in front, like in the lessons.
import { UNITS, getCodeOfName, invertAlgorithm } from "./square1Moves.js";
import { findShortWay, isNear } from "./square1Search.js";
import { SQUARE1_CORNERS, SQUARE1_EDGES } from "./square1Stages.js";

// At a competition, a position that needs fewer than 11 moves is not used. That is only
// possible with so few slashes.
const FEW_SLASHES = 5;

const HALF = UNITS / 2;

// Every way to fill half a layer with corners, as 2, and edges, as 1.
const listHalves = (room = HALF) =>
  room === 0
    ? [[]]
    : [1, 2]
        .filter((width) => width <= room)
        .flatMap((width) =>
          listHalves(room - width).map((rest) => [width, ...rest])
        );

const HALVES = listHalves();
const countCorners = (widths) => widths.filter((width) => width === 2).length;

// The four halves of the two layers, for each shape where / goes.
let shapes = null;

export const listShapes = () => {
  if (shapes) return shapes;
  const layers = HALVES.flatMap((one) =>
    HALVES.map((other) => [...one, ...other])
  );
  shapes = layers.flatMap((top) =>
    layers
      .filter(
        (bottom) =>
          countCorners(top) + countCorners(bottom) === SQUARE1_CORNERS.length
      )
      .map((bottom) => [top, bottom])
  );
  return shapes;
};

const pick = (count, random) => Math.floor(random() * count);

const shuffle = (list, random) => {
  const left = [...list];
  return list.map(() => left.splice(pick(left.length, random), 1)[0]);
};

export const pickRandomState = (random = Math.random) => {
  const corners = shuffle(SQUARE1_CORNERS, random).map(getCodeOfName);
  const edges = shuffle(SQUARE1_EDGES, random).map(getCodeOfName);
  const all = listShapes();
  const [top, bottom] = all[pick(all.length, random)].map((widths) =>
    widths
      .map((width) => (width === 2 ? corners : edges).pop().repeat(width))
      .join("")
  );
  return { top, bottom, isFlipped: random() < 0.5 };
};

export const makeSquare1Scramble = (random = Math.random) => {
  for (;;) {
    const state = pickRandomState(random);
    if (!isNear(state, FEW_SLASHES))
      return invertAlgorithm(findShortWay(state));
  }
};
