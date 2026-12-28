import { BLIND_PUZZLES, getSizeOfPuzzle } from "../lessons/lessons";
import { MORE_COLOURS } from "../puzzles/megaminx/minxColours";
import { drawUprightSide } from "../puzzles/megaminx/minxDrawing";
import { MEGAMINX } from "../puzzles/megaminx/minxMoves";
import { PYRAMID } from "../puzzles/pyramid/pyramidMoves";
import { SKEWB } from "../puzzles/skewb/skewbMoves";
import { SQUARE1 } from "../puzzles/square1/square1Moves";
import { StyledPuzzleIcon } from "./Home.styles";

const COLOURS = ["#ffff00", "#ff8c00", "#008000", "#ff0000", "#0060ff"];
const BLIND_COLOURS = ["#3a3f48"];
const GAP = 0.12;

// One face of a pyramid: nine triangles in three rows, every second one upside down.
const PYRAMID_COLOURS = ["#ffff00", "#008000", "#ff0000", "#0060ff"];
const HEIGHT = Math.sqrt(3) / 2;
const TRIANGLES = [0, 1, 2].flatMap((row) =>
  Array.from({ length: 2 * row + 1 }, (_, index) => ({
    x: (2 - row + index) / 2,
    y: row * HEIGHT,
    isDown: index % 2 === 1,
  }))
);

const PyramidIcon = () => (
  <StyledPuzzleIcon viewBox="-0.1 -0.3 3.2 3.2" aria-hidden="true">
    {TRIANGLES.map(({ x, y, isDown }, index) => {
      const point = (left, height) =>
        `${(x + left).toFixed(2)},${(y + height * HEIGHT).toFixed(2)}`;
      // A little smaller, so that there is a gap between two of them.
      const near = isDown ? 0.1 : 0.9;
      const far = isDown ? 0.8 : 0.2;
      return (
        <polygon
          key={index}
          points={[point(0.14, near), point(0.86, near), point(0.5, far)].join(
            " "
          )}
          fill={PYRAMID_COLOURS[index % PYRAMID_COLOURS.length]}
          stroke="var(--sticker-line)"
          strokeWidth={0.04}
          strokeLinejoin="round"
        />
      );
    })}
  </StyledPuzzleIcon>
);

// One face of a Skewb: a square that stands on a corner, and four triangles around it.
const SKEWB_SHAPES = [
  { points: "1.5,0.33 2.67,1.5 1.5,2.67 0.33,1.5", colour: "#ffff00" },
  { points: "0,0 1.16,0 0,1.16", colour: "#008000" },
  { points: "3,0 3,1.16 1.84,0", colour: "#ff0000" },
  { points: "3,3 1.84,3 3,1.84", colour: "#0060ff" },
  { points: "0,3 0,1.84 1.16,3", colour: "#ff8c00" },
];

const SkewbIcon = () => (
  <StyledPuzzleIcon viewBox="-0.1 -0.1 3.2 3.2" aria-hidden="true">
    {SKEWB_SHAPES.map(({ points, colour }) => (
      <polygon
        key={points}
        points={points}
        fill={colour}
        stroke="var(--sticker-line)"
        strokeWidth={0.04}
        strokeLinejoin="round"
      />
    ))}
  </StyledPuzzleIcon>
);

// One layer of a Square-1 from above: corners like kites, and triangles between them.
const SQUARE1_COLOURS = ["#ffff00", "#ff8c00", "#ff0000", "#0060ff"];
const SQUARE1_QUARTER = [
  { points: "0,-0.12 0.36,-1.47 -0.36,-1.47", colour: 0 },
  { points: "0.09,-0.09 0.46,-1.47 1.47,-1.47 1.47,-0.46", colour: 1 },
];

const Square1Icon = () => (
  <StyledPuzzleIcon viewBox="-1.6 -1.6 3.2 3.2" aria-hidden="true">
    {[0, 1, 2, 3].flatMap((turn) =>
      SQUARE1_QUARTER.map(({ points, colour }) => (
        <polygon
          key={`${turn}${points}`}
          points={points}
          transform={`rotate(${turn * 90})`}
          fill={colour ? SQUARE1_COLOURS[(turn % 3) + 1] : SQUARE1_COLOURS[0]}
          stroke="var(--sticker-line)"
          strokeWidth={0.04}
          strokeLinejoin="round"
        />
      ))
    )}
  </StyledPuzzleIcon>
);

// One side of a Megaminx: a star with five corners.
const MINX_STICKERS = drawUprightSide("U", 0.09).stickers;
const MINX_COLOURS = [
  ...["#ffff00", "#ff8c00", "#0060ff", MORE_COLOURS.pink],
  ...[MORE_COLOURS.lightGreen, MORE_COLOURS.purple],
];

const MinxIcon = () => (
  <StyledPuzzleIcon viewBox="-0.92 -0.98 1.84 1.84" aria-hidden="true">
    {MINX_STICKERS.map(({ points }, index) => (
      <polygon
        key={points}
        points={points}
        fill={MINX_COLOURS[index === 0 ? 0 : ((index - 1) % 5) + 1]}
        stroke="var(--sticker-line)"
        strokeWidth={0.024}
        strokeLinejoin="round"
      />
    ))}
  </StyledPuzzleIcon>
);

const OTHERS = {
  [PYRAMID]: PyramidIcon,
  [SKEWB]: SkewbIcon,
  [SQUARE1]: Square1Icon,
  [MEGAMINX]: MinxIcon,
};

// One face of a cube with this many stickers on each side. Blindfolded, they are dark.
const PuzzleIcon = ({ puzzle }) => {
  const Other = OTHERS[puzzle];
  if (Other) return <Other />;
  const size = getSizeOfPuzzle(puzzle);
  const colours = BLIND_PUZZLES.includes(puzzle) ? BLIND_COLOURS : COLOURS;
  return (
    <StyledPuzzleIcon
      viewBox={`${-GAP} ${-GAP} ${size + GAP} ${size + GAP}`}
      aria-hidden="true"
    >
      {Array.from({ length: size * size }, (_, index) => {
        const row = Math.floor(index / size);
        return (
          <rect
            key={index}
            x={index % size}
            y={row}
            width={1 - GAP}
            height={1 - GAP}
            rx={GAP}
            stroke="var(--sticker-line)"
            strokeWidth={0.04}
            fill={colours[((index % size) * 2 + row * 3) % colours.length]}
          />
        );
      })}
    </StyledPuzzleIcon>
  );
};

export default PuzzleIcon;
