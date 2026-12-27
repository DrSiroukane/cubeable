// A drawn Skewb, as it looks when a corner points at you: the top, the front on the left
// and the right side. It is made of flat shapes, so that it stays sharp on paper.
import { SKEWB_SIDE_SIZE, drawSkewbSide } from "./drawSkewbSide.js";
import {
  findSkewbSpots,
  getPlaceOnSkewbSide,
  getSkewbSpots,
  readSkewbStickers,
} from "./skewbFacelets.js";
import { SKEWB_CORNERS } from "./skewbMoves.js";

// How far it is turned, and how far it is tilted: the same as for a drawn cube.
const TURN = (34 * Math.PI) / 180;
const TILT = (28 * Math.PI) / 180;
const HALF = SKEWB_SIDE_SIZE / 2;

const project = ([x, y, z]) => {
  const right = x * Math.cos(TURN) - z * Math.sin(TURN);
  const near = x * Math.sin(TURN) + z * Math.cos(TURN);
  return [right, near * Math.sin(TILT) - y * Math.cos(TILT)];
};

// The sides in sight. For each one: where it faces, and where its right edge and its upper
// edge are.
const SIDES = {
  U: { out: [0, 1, 0], right: [1, 0, 0], above: [0, 0, -1] },
  F: { out: [0, 0, 1], right: [1, 0, 0], above: [0, 1, 0] },
  R: { out: [1, 0, 0], right: [0, 0, -1], above: [0, 1, 0] },
};

// From a point of the flat side to the picture.
const putOnSide =
  ({ out, right, above }) =>
  ([across, down]) =>
    project(
      out.map(
        (value, axis) =>
          value * HALF +
          right[axis] * (across - HALF) +
          above[axis] * (HALF - down)
      )
    );

const { corners: SIDE_CORNERS, stickers: SHAPES } = drawSkewbSide(0.16);

export const SEEN_SKEWB_SPOTS = Object.keys(SIDES).flatMap(getSkewbSpots);

// Gives the dark sides, and the stickers on them: { key, letter, corners, middle }, without
// a letter for those that do not matter.
export const drawSkewb = (skewb, shown) => {
  const colours = readSkewbStickers(skewb);
  const shownSpots = findSkewbSpots(skewb, shown);
  const sides = Object.entries(SIDES);
  return {
    sides: sides.map(([key, side]) => ({
      key,
      corners: SIDE_CORNERS.map(putOnSide(side)),
    })),
    stickers: sides.flatMap(([face, side]) =>
      getSkewbSpots(face).map((spot) => {
        const { corners, middle } = SHAPES[getPlaceOnSkewbSide(spot)];
        return {
          key: spot,
          letter: shownSpots.includes(spot) ? colours[spot] : null,
          corners: corners.map(putOnSide(side)),
          middle: putOnSide(side)(middle),
        };
      })
    ),
  };
};

// Where the middle of a side in sight is.
export const findSkewbSide = (face) => putOnSide(SIDES[face])([HALF, HALF]);

// The corners of the moves that can be seen: { letter, at }.
export const findSkewbCorners = () =>
  [..."RLU"].map((letter) => ({
    letter,
    at: project(SKEWB_CORNERS[letter].map((value) => value * HALF)),
  }));

// R takes the right side along, from the lower corner in front to the upper one at the back.
export const findSkewbTurnArrow = () =>
  [
    [0.65, 2.35],
    [2.35, 0.65],
  ].map(putOnSide(SIDES.R));

// Half a turn like a wheel takes the top to the right, and on.
export const findWheelArrow = () => [findSkewbSide("U"), findSkewbSide("R")];
