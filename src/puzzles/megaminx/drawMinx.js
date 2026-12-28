// A drawn Megaminx: some of its sides in space, or the top from above. It is made of flat
// shapes, so that it stays sharp on paper.
import { drawInSpace, drawTop } from "./minxDrawing.js";
import {
  findMinxSpots,
  findSpotOfPlace,
  readHeldMinxStickers,
} from "./minxFacelets.js";

const GAP = 0.07;
const DRAWINGS = new Map();

const getDrawing = (look) => {
  if (!DRAWINGS.has(look)) {
    DRAWINGS.set(look, look === "top" ? drawTop(GAP) : drawInSpace(GAP, look));
  }
  return DRAWINGS.get(look);
};

// Gives the dark sides, and the stickers on them: { key, letter, corners, middle }, without
// a letter for those that do not matter.
export const drawMinx = (minx, shown, look) => {
  const colours = readHeldMinxStickers(minx);
  const shownSpots = new Set(findMinxSpots(minx, shown));
  const sides = Object.entries(getDrawing(look));
  return {
    sides: sides.flatMap(([key, { corners }]) =>
      corners ? [{ key, corners }] : []
    ),
    stickers: sides.flatMap(([side, { stickers }]) =>
      stickers.map(({ place, corners, middle }) => {
        const spot = findSpotOfPlace(place);
        return {
          key: spot,
          side,
          letter: shownSpots.has(spot) ? colours[spot] : null,
          corners,
          middle,
        };
      })
    ),
  };
};

const findMiddle = (look, side, neighbour) =>
  getDrawing(look)[side].stickers.find(({ place }) =>
    neighbour
      ? place.length === 2 && place[1] === neighbour
      : place.length === 1
  ).middle;

// Where the letter of a side goes.
export const findMinxSide = (look, side) => findMiddle(look, side);

// How the right side turns: from the edge in front to the one at the back.
export const findMinxTurnArrow = (look) =>
  ["F", "U"].map((neighbour) => findMiddle(look, "R", neighbour));
