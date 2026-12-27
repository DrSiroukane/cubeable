import { useMemo } from "react";
import { timer } from "../../localization/words";
import {
  SKEWB_SIDE_SIZE,
  drawSkewbSide,
} from "../../puzzles/skewb/drawSkewbSide";
import {
  SKEWB_SIDES,
  getPlaceOnSkewbSide,
  getSideOfSkewbSpot,
  getSkewbSpots,
} from "../../puzzles/skewb/skewbFacelets";
import { readTimedSkewb } from "./timerScramble";

const COLOURS = {
  U: "#ffff00",
  D: "#ffffff",
  F: "#009a00",
  B: "#0050ff",
  R: "#ff8c00",
  L: "#e00000",
};

// Where each side is when the Skewb is folded open like a cube.
const PLACES = {
  U: [1, 0],
  L: [0, 1],
  F: [1, 1],
  R: [2, 1],
  B: [3, 1],
  D: [1, 2],
};
const STEP = SKEWB_SIDE_SIZE + 0.15;
const BOX = `-0.1 -0.1 ${4 * STEP + 0.05} ${3 * STEP + 0.05}`;

const { stickers: SHAPES } = drawSkewbSide(0.14);
const SPOTS = SKEWB_SIDES.flatMap(getSkewbSpots);

// All six sides of the scrambled Skewb, to compare with a real one. marked: the stickers
// to look at. The others are pale then.
const SkewbNet = ({ scramble, marked }) => {
  const stickers = useMemo(() => readTimedSkewb(scramble), [scramble]);
  return (
    <svg viewBox={BOX} role="img" aria-label={timer.skewb.picture}>
      {SPOTS.map((spot) => {
        const [across, down] = PLACES[getSideOfSkewbSpot(spot)];
        return (
          <polygon
            key={spot}
            transform={`translate(${across * STEP} ${down * STEP})`}
            points={SHAPES[getPlaceOnSkewbSide(spot)].points}
            fill={COLOURS[stickers[spot]]}
            stroke="var(--sticker-line)"
            strokeWidth={0.06}
            strokeLinejoin="round"
            opacity={!marked || marked.includes(spot) ? 1 : 0.25}
          />
        );
      })}
    </svg>
  );
};

export default SkewbNet;
