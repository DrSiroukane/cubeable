// How a cuber holds the cube to solve it blindfolded: which colour is on top, and which one
// in front. Everyone does that in their own way, and keeps it for years. The letters belong to
// the places, so only the colours are others then. The browser remembers it.
import { createSavedState } from "../storage/savedState.js";

// Where the colours are when yellow is on top and green in front, as in the rest of the app.
// The name of a colour is the side where it is then.
const WHERE = {
  U: [0, 1, 0],
  D: [0, -1, 0],
  F: [0, 0, 1],
  B: [0, 0, -1],
  R: [1, 0, 0],
  L: [-1, 0, 0],
};

export const COLOURS = Object.keys(WHERE);

const findColour = (vector) =>
  COLOURS.find((colour) =>
    WHERE[colour].every((value, index) => value === vector[index])
  );

export const getOpposite = (colour) =>
  findColour(WHERE[colour].map((value) => -value));

// What can be in front: not the colour on top, and not the one below.
export const getFronts = (top) =>
  COLOURS.filter((colour) => colour !== top && colour !== getOpposite(top));

const findRight = ([a, b, c], [d, e, f]) => [
  b * f - c * e,
  c * d - a * f,
  a * e - b * d,
];

// Which colour is on each side: { U: "D", ... } if white is on top.
export const findHoldColours = ({ top, front }) => {
  const right = findColour(findRight(WHERE[top], WHERE[front]));
  return {
    U: top,
    F: front,
    R: right,
    D: getOpposite(top),
    B: getOpposite(front),
    L: getOpposite(right),
  };
};

const DEFAULT = { top: "U", front: "F" };

const { get, save, subscribe } = createSavedState(
  "rubiks-cube-hold",
  DEFAULT,
  ({ top, front }) =>
    COLOURS.includes(top) && getFronts(top).includes(front)
      ? { top, front }
      : DEFAULT
);

export const getHold = get;
export const subscribeToHold = subscribe;

// The colour in front stays if it can.
export const chooseTop = (top) => {
  const { front } = get();
  const fronts = getFronts(top);
  save({ top, front: fronts.includes(front) ? front : fronts[0] });
};

export const chooseFront = (front) => save({ ...get(), front });
