import { Line } from "../../ui/Arrow";
import { FIGURE_COLOURS, FIGURE_HIDDEN } from "../../ui/figureColours";
import { Sign } from "../../ui/signs/Sign";
import { getColourOfSide } from "./square1Colours";
import { drawCut, drawLayer, drawMiddle, drawTurn } from "./drawSquare1";
import { makeCube, readState } from "./square1Moves";

const DARK = "#1b1f26";
const LIT = "#b0127a";

// The tip of a corner that stands out is this far away from the middle.
const SIZE = 1.95;

const getPaint = (letter) =>
  FIGURE_COLOURS[getColourOfSide(letter)] ?? FIGURE_HIDDEN;

const Layer = ({ pieces, layer, shown, lit, hasCut, hasTurn }) => {
  const drawings = drawLayer(pieces, layer, shown);
  const [from, to] = drawCut(layer);
  return (
    <>
      {drawings.map(({ name, body }) => (
        <polygon
          key={name}
          points={body}
          fill={DARK}
          stroke={DARK}
          strokeWidth={0.08}
        />
      ))}
      {drawings.map(({ name, stickers }) => (
        <g key={name} data-piece={name}>
          {stickers.map(({ letter, points, middle }, index) => (
            <g key={index}>
              <polygon
                data-sticker={letter ?? "hidden"}
                points={points}
                fill={getPaint(letter)}
              />
              <Sign
                letter={getColourOfSide(letter)}
                x={middle[0]}
                y={middle[1]}
                size={index === 0 ? 0.55 : 0.3}
              />
            </g>
          ))}
        </g>
      ))}
      {drawings
        .filter(({ id }) => lit?.includes(id))
        .map(({ name, body }) => (
          <g key={name} data-lit={name}>
            <polygon
              points={body}
              fill="none"
              stroke="#ffffff"
              strokeWidth={0.2}
            />
            <polygon
              points={body}
              fill="none"
              stroke={LIT}
              strokeWidth={0.11}
            />
          </g>
        ))}
      {hasCut && (
        <line
          data-cut
          x1={from[0]}
          y1={from[1]}
          x2={to[0]}
          y2={to[1]}
          stroke="var(--cut, #00b8d4)"
          strokeWidth={0.07}
          strokeDasharray="0.17 0.12"
        />
      )}
      {hasTurn && (
        <g data-turn={layer}>
          <Line path={drawTurn(layer)} width={0.2} />
          <Line path={drawTurn(layer)} stroke="#ffffff" width={0.09} />
        </g>
      )}
    </>
  );
};

// The middle layer from the front, as wide as a layer.
const Middle = ({ isFlipped, y }) =>
  drawMiddle(isFlipped).map(({ letter, from, to }, index) => (
    <rect
      key={index}
      data-middle={letter}
      x={2.3 * from - 1.15 + 0.03}
      y={y}
      width={2.3 * (to - from) - 0.06}
      height={0.34}
      rx={0.05}
      fill={getPaint(letter)}
      stroke={DARK}
      strokeWidth={0.06}
    />
  ));

const MIDDLE_ROOM = 0.6;

const PLACES = {
  U: { isWide: [0, 0], isTall: [0, 0] },
  D: { isWide: [2 * SIZE, 0], isTall: [0, 2 * SIZE] },
};

// One layer of a Square-1, or both of them. layers: "U", "D" or "UD". It is one from the 3D
// view, or else as it is after the moves of setup. shown: the stickers with their colours.
// lit: the ids of pieces with a rim. hasTurn: with an arrow for a quarter turn. isWide: beside each other and not one above the other.
// hasMiddle: with the middle layer before each front.
const Square1Picture = ({
  setup,
  pieces = makeCube(setup),
  layers = "UD",
  shown,
  lit,
  label,
  width: shownWidth,
  hasCut = true,
  hasTurn = false,
  isWide = false,
  hasMiddle = false,
}) => {
  const isBoth = layers.length === 2;
  const room = hasMiddle ? MIDDLE_ROOM : 0;
  const width = 2 * SIZE * (isBoth && isWide ? 2 : 1);
  const height = 2 * SIZE * (isBoth && !isWide ? 2 : 1) + room;
  const { isFlipped } = readState(pieces);
  // The front is below on top, and above in the lower layer.
  const [lower, middleY] = isWide ? [room, -SIZE - 0.42] : [room, SIZE + 0.12];
  return (
    <svg
      viewBox={[-SIZE, -SIZE, width, height]
        .map((value) => value.toFixed(2))
        .join(" ")}
      data-is-wide={(isBoth && isWide) || undefined}
      {...(label
        ? { role: "img", "aria-label": label }
        : { "aria-hidden": true })}
      width={shownWidth}
      strokeLinejoin="round"
    >
      {[...layers].map((layer) => {
        const [x, y] = isBoth
          ? PLACES[layer][isWide ? "isWide" : "isTall"]
          : [0, 0];
        return (
          <g
            key={layer}
            transform={`translate(${x} ${layer === "D" ? y + lower : y})`}
          >
            <Layer
              pieces={pieces}
              layer={layer}
              shown={shown}
              lit={lit}
              hasCut={hasCut}
              hasTurn={hasTurn}
            />
            {hasMiddle && isWide && layer === "D" && (
              <Middle isFlipped={isFlipped} y={middleY} />
            )}
          </g>
        );
      })}
      {hasMiddle && layers.includes("U") && (
        <Middle isFlipped={isFlipped} y={SIZE + 0.12} />
      )}
    </svg>
  );
};

export default Square1Picture;
