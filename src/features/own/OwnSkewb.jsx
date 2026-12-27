// Here the user types in the colours of a real Skewb, side after side.
import { own } from "../../localization/words";
import OwnBySides from "./OwnBySides";
import {
  SKEWB_SIDE_SIZE,
  drawSkewbSide,
} from "../../puzzles/skewb/drawSkewbSide";
import {
  NUM_OF_SKEWB_COLOUR,
  SKEWB_COLOURS,
  SKEWB_SIDES,
  findSkewbProblem,
  getPlaceOnSkewbSide,
  getSideOfSkewbSpot,
  getSkewbSpots,
  putSkewbTogether,
  turnSkewbSide,
} from "../../puzzles/skewb/skewbFacelets";

const SMALL = drawSkewbSide(0.2);
const BIG = drawSkewbSide(0.16);

// Folded open like a cube.
const STEP = SKEWB_SIDE_SIZE + 0.35;
const NET = {
  U: [1, 0],
  L: [0, 1],
  F: [1, 1],
  R: [2, 1],
  B: [3, 1],
  D: [1, 2],
};

const PUZZLE = {
  sides: SKEWB_SIDES,
  colours: SKEWB_COLOURS,
  numOfColour: NUM_OF_SKEWB_COLOUR,
  getSpots: getSkewbSpots,
  getPlace: getPlaceOnSkewbSide,
  getSide: getSideOfSkewbSpot,
  findProblem: findSkewbProblem,
  putTogether: putSkewbTogether,
  turnSide: turnSkewbSide,
  signSize: 0.75,
  net: {
    box: `-0.2 -0.2 ${4 * STEP + 0.05} ${3 * STEP + 0.05}`,
    places: Object.fromEntries(
      Object.entries(NET).map(([side, place]) => [
        side,
        place.map((steps) => steps * STEP),
      ])
    ),
    draw: () => SMALL,
  },
  big: {
    box: `-0.15 -0.15 ${SKEWB_SIDE_SIZE + 0.3} ${SKEWB_SIDE_SIZE + 0.3}`,
    draw: () => BIG,
  },
};

const OwnSkewb = (props) => (
  <OwnBySides
    puzzle={PUZZLE}
    getWords={() => ({ sideTitle: own.sideTitle, ...own.skewb })}
    {...props}
  />
);

export default OwnSkewb;
