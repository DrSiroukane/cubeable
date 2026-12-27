// Here the user types in the colours of a real pyramid, side after side.
import { own } from "../../localization/words";
import OwnBySides from "./OwnBySides";
import {
  NUM_OF_PYRAMID_COLOUR,
  PYRAMID_COLOURS,
  PYRAMID_SIDES,
  findPyramidProblem,
  getPlaceOnSide,
  getPyramidSpots,
  getSideOfSpot,
  isUpsideDown,
  putPyramidTogether,
} from "../../puzzles/pyramid/pyramidFacelets";
import {
  SIDE_HEIGHT,
  SIDE_WIDTH,
  drawSide,
} from "../../puzzles/pyramid/triangles";

const SMALL = { true: drawSide(true, 0.78), false: drawSide(false, 0.78) };
const BIG = { true: drawSide(true, 0.8), false: drawSide(false, 0.8) };

// Beside the front as when the pyramid is turned, and the bottom below it.
const GAP = 0.35;

const PUZZLE = {
  sides: PYRAMID_SIDES,
  colours: PYRAMID_COLOURS,
  numOfColour: NUM_OF_PYRAMID_COLOUR,
  getSpots: getPyramidSpots,
  getPlace: getPlaceOnSide,
  getSide: getSideOfSpot,
  findProblem: findPyramidProblem,
  putTogether: putPyramidTogether,
  signSize: 0.5,
  net: {
    box: `-0.2 -0.2 ${3 * SIDE_WIDTH + 2 * GAP + 0.4} ${2 * SIDE_HEIGHT + GAP + 0.4}`,
    places: {
      L: [0, 0],
      F: [SIDE_WIDTH + GAP, 0],
      R: [2 * (SIDE_WIDTH + GAP), 0],
      D: [SIDE_WIDTH + GAP, SIDE_HEIGHT + GAP],
    },
    draw: (side) => SMALL[isUpsideDown(side)],
  },
  big: {
    box: `-0.15 -0.15 ${SIDE_WIDTH + 0.3} ${SIDE_HEIGHT + 0.3}`,
    draw: (side) => BIG[isUpsideDown(side)],
  },
};

const OwnPyramid = (props) => (
  <OwnBySides puzzle={PUZZLE} getWords={() => own.pyramid} {...props} />
);

export default OwnPyramid;
