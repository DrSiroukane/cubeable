import Arrow from "../../ui/Arrow";
import { FIGURE_COLOURS, FIGURE_HIDDEN } from "../../ui/figureColours";
import { Sign } from "../../ui/signs/Sign";
import {
  drawSkewb,
  findSkewbCorners,
  findSkewbSide,
  findSkewbTurnArrow,
  findWheelArrow,
} from "./drawSkewb";
import { makeCube } from "./skewbMoves";

const DARK = "#16202c";

const write = (points) =>
  points
    .map((point) => point.map((value) => value.toFixed(3)).join())
    .join(" ");

const findArrow = (turn) => {
  if (turn === "wheel") return findWheelArrow();
  const arrow = findSkewbTurnArrow();
  return turn === "back" ? arrow.toReversed() : arrow;
};

// The letters of the corners are next to them, away from the middle.
const Letter = ({ letter, at }) => {
  const away = 1 + 0.42 / Math.hypot(...at);
  return (
    <text
      x={at[0] * away}
      y={at[1] * away}
      dy="0.36em"
      textAnchor="middle"
      fontSize={0.75}
      fontWeight={700}
      fill={DARK}
    >
      {letter}
    </text>
  );
};

const BOX = "-2.36 -2.4 4.72 4.8";
const BOX_WITH_LETTERS = "-2.8 -3.1 5.6 5.5";

// Like CubePicture, for a Skewb. turn: "corner", "back" or "wheel" for an arrow. way: the
// two sides between which a centre moves, such as "UF".
const SkewbPicture = ({
  setup,
  shown,
  label,
  turn,
  way,
  hasLetters,
  width,
}) => {
  const { sides, stickers } = drawSkewb(makeCube(setup), shown);
  const [from, to] = turn
    ? findArrow(turn)
    : [...(way ?? "")].map(findSkewbSide);
  return (
    <svg
      viewBox={hasLetters ? BOX_WITH_LETTERS : BOX}
      {...(label
        ? { role: "img", "aria-label": label }
        : { "aria-hidden": true })}
      width={width}
      strokeLinejoin="round"
    >
      {sides.map(({ key, corners }) => (
        <polygon
          key={key}
          points={write(corners)}
          fill="#1b1f26"
          stroke="#1b1f26"
          strokeWidth={0.1}
        />
      ))}
      {stickers.map(({ key, letter, corners }) => (
        <polygon
          key={key}
          data-sticker={letter ?? "hidden"}
          points={write(corners)}
          fill={FIGURE_COLOURS[letter] ?? FIGURE_HIDDEN}
        />
      ))}
      {stickers.map(({ key, letter, middle: [x, y] }) => (
        <Sign key={key} letter={letter} x={x} y={y} size={0.6} />
      ))}
      {from && <Arrow from={from} to={to} gap={way ? 0.35 : 0} head={0.3} />}
      {hasLetters &&
        findSkewbCorners().map(({ letter, at }) => (
          <Letter key={letter} letter={letter} at={at} />
        ))}
    </svg>
  );
};

export default SkewbPicture;
