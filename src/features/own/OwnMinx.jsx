// Here the user types in the colours of a real Megaminx, side after side.
import { own } from "../../localization/words";
import OwnBySides from "./OwnBySides";
import {
  OPEN_BOX,
  TO_TIP,
  drawOpen,
  drawUprightSide,
} from "../../puzzles/megaminx/minxDrawing";
import {
  MINX_COLOURS,
  MINX_SIDES_TO_TYPE,
  NUM_OF_MINX_COLOUR,
  findEarlyMinxProblem,
  findMinxProblem,
  getKeyOfSpot,
  getMinxSpots,
  getSideOfMinxSpot,
  indexStickers,
  isCentreSpot,
  turnMinxSide,
} from "../../puzzles/megaminx/minxFacelets";

const forEachSide = (getOne) =>
  Object.fromEntries(MINX_SIDES_TO_TYPE.map((side) => [side, getOne(side)]));

const OPEN = drawOpen(0.08);
const SMALL = forEachSide((side) => indexStickers(OPEN[side]));
const BIG = forEachSide((side) => indexStickers(drawUprightSide(side, 0.07)));
const BIG_SIZE = TO_TIP + 0.12;

const PUZZLE = {
  sides: MINX_SIDES_TO_TYPE,
  colours: MINX_COLOURS,
  numOfColour: NUM_OF_MINX_COLOUR,
  getSpots: getMinxSpots,
  getPlace: getKeyOfSpot,
  getSide: getSideOfMinxSpot,
  isFixed: isCentreSpot,
  findEarly: findEarlyMinxProblem,
  findProblem: findMinxProblem,
  // Nobody can say which side was held in another way, as each centre says where it is.
  putTogether: () => null,
  turnSide: turnMinxSide,
  signSize: 0.26,
  net: {
    box: OPEN_BOX.join(" "),
    places: forEachSide((side) => OPEN[side].at),
    draw: (side) => SMALL[side],
    // An edge is one wide here, and more than two for the others.
    scale: 0.4,
  },
  big: {
    box: `${-BIG_SIZE} ${-BIG_SIZE} ${2 * BIG_SIZE} ${2 * BIG_SIZE}`,
    draw: (side) => BIG[side],
    scale: 0.4,
  },
};

const OwnMinx = (props) => (
  <OwnBySides puzzle={PUZZLE} getWords={() => own.megaminx} {...props} />
);

export default OwnMinx;
