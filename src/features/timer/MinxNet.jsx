import { useMemo } from "react";
import { FIGURE_COLOURS } from "../../ui/figureColours";
import { timer } from "../../localization/words";
import { OPEN_BOX, drawOpen } from "../../puzzles/megaminx/minxDrawing";
import { findSpotOfPlace } from "../../puzzles/megaminx/minxFacelets";
import { readTimedMinx } from "./timerScramble";

const STICKERS = Object.values(drawOpen(0.05)).flatMap(({ at, stickers }) =>
  stickers.map(({ place, points }) => ({
    spot: findSpotOfPlace(place),
    points,
    at: at.map((value) => value.toFixed(3)).join(" "),
  }))
);

// All twelve sides of the scrambled Megaminx, to compare with a real one. marked: the
// stickers to look at. The others are pale then.
const MinxNet = ({ scramble, marked }) => {
  const stickers = useMemo(() => readTimedMinx(scramble), [scramble]);
  return (
    <svg
      viewBox={OPEN_BOX.join(" ")}
      role="img"
      aria-label={timer.megaminx.picture}
    >
      {STICKERS.map(({ spot, points, at }) => (
        <polygon
          key={spot}
          transform={`translate(${at})`}
          points={points}
          fill={FIGURE_COLOURS[stickers[spot]]}
          stroke="var(--sticker-line)"
          strokeWidth={0.03}
          strokeLinejoin="round"
          opacity={!marked || marked.includes(spot) ? 1 : 0.25}
        />
      ))}
    </svg>
  );
};

export default MinxNet;
