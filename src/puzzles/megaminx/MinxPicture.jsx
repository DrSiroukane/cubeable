import Arrow from "../../ui/Arrow";
import {
  FIGURE_BODY,
  FIGURE_COLOURS,
  MINX_HIDDEN,
} from "../../ui/figureColours";
import { Sign } from "../../ui/signs/Sign";
import { drawMinx, findMinxSide, findMinxTurnArrow } from "./drawMinx";
import { writePoints } from "./minxDrawing";
import { makeCube } from "./minxMoves";
import { NAMES_OF_SIDES } from "./minxTurns";

const DARK = "#16202c";

const BOXES = {
  top: "-1.06 -1.06 2.12 1.98",
  space: "-1.48 -1.48 2.96 2.96",
};

// The letters of the moves, on the centres of the sides.
const Letter = ({ side, at: [x, y] }) => (
  <text
    x={x}
    y={y}
    dy="0.36em"
    textAnchor="middle"
    fontSize={0.36}
    fontWeight={700}
    fill={DARK}
    stroke="#ffffff"
    strokeWidth={0.09}
    paintOrder="stroke"
  >
    {NAMES_OF_SIDES[side] ?? side}
  </text>
);

// Like CubePicture, for a Megaminx. look: "above", "side", "front" or "below", or "top" for
// the last layer from above. turn: "side" or "back" for an arrow. letters: the sides that
// get their letter.
const MinxPicture = ({
  setup,
  shown,
  label,
  look = "above",
  turn,
  letters = [],
  width,
}) => {
  const { sides, stickers } = drawMinx(makeCube(setup), shown, look);
  const arrow = turn && findMinxTurnArrow(look);
  const [from, to] = turn === "back" ? arrow.toReversed() : (arrow ?? []);
  return (
    <svg
      viewBox={BOXES[look] ?? BOXES.space}
      {...(label
        ? { role: "img", "aria-label": label }
        : { "aria-hidden": true })}
      width={width}
      strokeLinejoin="round"
    >
      {sides.map(({ key, corners }) => (
        <polygon
          key={key}
          points={writePoints(corners)}
          fill={FIGURE_BODY}
          stroke={FIGURE_BODY}
          strokeWidth={0.06}
        />
      ))}
      {stickers.map(({ key, side, letter, corners }) => (
        <polygon
          key={key}
          data-sticker={letter ?? "hidden"}
          points={writePoints(corners)}
          fill={FIGURE_COLOURS[letter] ?? MINX_HIDDEN}
          // The strips have nothing dark behind them.
          {...(look === "top" &&
            side !== "U" && { stroke: FIGURE_BODY, strokeWidth: 0.03 })}
        />
      ))}
      {stickers.map(({ key, letter, middle: [x, y] }) => (
        <Sign key={key} letter={letter} x={x} y={y} size={0.24} />
      ))}
      {from && <Arrow from={from} to={to} head={0.2} />}
      {letters.map((side) => (
        <Letter key={side} side={side} at={findMinxSide(look, side)} />
      ))}
    </svg>
  );
};

export default MinxPicture;
