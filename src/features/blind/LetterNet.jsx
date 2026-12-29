import { LETTER_SETS, isWhole } from "../../solvers/blindLetters";
import { useHoldColours } from "../../ui/useHoldColours";
import { StyledMap } from "./Blind.styles";

// Where each side is when the cube is folded open.
const SIDES = [
  { face: "U", x: 1, y: 0 },
  { face: "L", x: 0, y: 1 },
  { face: "F", x: 1, y: 1 },
  { face: "R", x: 2, y: 1 },
  { face: "B", x: 3, y: 1 },
  { face: "D", x: 1, y: 2 },
];
// The usual colour of each side, with that of the letters on it.
const COLOURS = {
  U: { fill: "#ffe500", ink: "#16202c" },
  L: { fill: "#d01f1f", ink: "#ffffff" },
  F: { fill: "#0a7d27", ink: "#ffffff" },
  R: { fill: "#ff9a1f", ink: "#16202c" },
  B: { fill: "#1450d8", ink: "#ffffff" },
  D: { fill: "#ffffff", ink: "#16202c" },
};
const SPACE = 0.12;

// The stickers of a side, row by row: the places of its letters, which go round like a
// clock. A 3x3 only shows the letters that the lesson is about.
const PLACES = {
  mini: [
    [0, 1],
    [3, 2],
  ],
  corners: [
    [0, null, 1],
    [null, null, null],
    [3, null, 2],
  ],
  edges: [
    [null, 0, null],
    [3, null, 1],
    [null, 2, null],
  ],
  halves: [
    [null, null, 0, null],
    [3, null, null, null],
    [null, null, null, 1],
    [null, 2, null, null],
  ],
  centres: [
    [null, null, null, null],
    [null, 0, 1, null],
    [null, 3, 2, null],
    [null, null, null, null],
  ],
  big: [
    [0, null, 0, 1],
    [3, 0, 1, null],
    [null, 3, 2, 1],
    [3, 2, null, 2],
  ],
  edgeCentres: [
    [null, null, null, null, null],
    [null, null, 0, null, null],
    [null, 3, null, 1, null],
    [null, null, 2, null, null],
    [null, null, null, null, null],
  ],
  huge: [
    [0, null, 0, 0, 1],
    [3, 0, 0, 1, null],
    [3, 3, null, 1, 1],
    [null, 3, 2, 2, 1],
    [3, 2, 2, null, 2],
  ],
  both: [
    [0, 0, 1],
    [3, null, 1],
    [3, 2, 2],
  ],
};

const findPlaces = (letterKind) => {
  if (letterKind === "tCorners") return PLACES.corners;
  if (PLACES[letterKind]) return PLACES[letterKind];
  if (isWhole(letterKind)) return PLACES.both;
  return PLACES.edges;
};

// The letters on a solved cube that is folded open. buffers/swaps: optional lists of
// { letter, kind } to ring on the net (e.g. buffer and swap spot on a cheat sheet).
const isCornerCell = (top, left, size) =>
  (top === 0 || top === size - 1) && (left === 0 || left === size - 1);

const LetterNet = ({ letterKind, title, buffers = [], swaps = [] }) => {
  const holdColours = useHoldColours();
  const rows = findPlaces(letterKind);
  const size = rows.length;
  const step = size + SPACE;
  const hasBothTypes =
    size >= 3 &&
    rows.some((row, top) =>
      row.some((index, left) => index !== null && isCornerCell(top, left, size))
    ) &&
    rows.some((row, top) =>
      row.some(
        (index, left) => index !== null && !isCornerCell(top, left, size)
      )
    );
  const matches = (list, letter, isCorner) =>
    list.some(
      (item) =>
        item.letter === letter &&
        (item.kind === "corners" ? isCorner : !isCorner)
    );
  return (
    <StyledMap
      viewBox={`-0.1 -0.1 ${4 * step + 0.1} ${3 * step + 0.1}`}
      role="img"
      aria-label={title}
    >
      {SIDES.map(({ face, x, y }) => {
        const { fill, ink } = COLOURS[holdColours?.[face] ?? face];
        // They are the same for the corners and for the edges.
        const letters = LETTER_SETS.corners.getLettersOfSide(face);
        return (
          <g key={face} transform={`translate(${x * step} ${y * step})`}>
            {rows.flatMap((row, top) =>
              row.map((index, left) => {
                const isCentre = [top, left].every(
                  (place) => place > 0 && place < size - 1
                );
                const isUnused = index === null && !isCentre;
                const isCorner = isCornerCell(top, left, size);
                const letter = index !== null ? letters[index] : null;
                const isBuffer =
                  letter !== null && matches(buffers, letter, isCorner);
                const isSwap =
                  letter !== null && matches(swaps, letter, isCorner);
                return (
                  <g
                    key={`${top} ${left}`}
                    transform={`translate(${left} ${top})`}
                  >
                    <rect
                      width="0.94"
                      height="0.94"
                      rx="0.12"
                      fill={fill}
                      opacity={isUnused ? 0.3 : 1}
                    />
                    {hasBothTypes && index !== null && !isCorner && (
                      <circle
                        cx="0.47"
                        cy="0.47"
                        r="0.34"
                        fill={
                          ink === "#ffffff"
                            ? "rgba(0,0,0,0.22)"
                            : "rgba(22,32,44,0.1)"
                        }
                      />
                    )}
                    {isBuffer && (
                      <rect
                        x="0.06"
                        y="0.06"
                        width="0.82"
                        height="0.82"
                        rx="0.1"
                        fill="none"
                        stroke={ink === "#ffffff" ? "#ffffff" : "#16202c"}
                        strokeWidth="0.1"
                      />
                    )}
                    {isSwap && (
                      <circle
                        cx="0.47"
                        cy="0.47"
                        r="0.39"
                        fill="none"
                        stroke={ink === "#ffffff" ? "#ffffff" : "#16202c"}
                        strokeWidth="0.08"
                        strokeDasharray="0.14 0.08"
                      />
                    )}
                    {letter !== null && (
                      <text
                        x="0.47"
                        y="0.69"
                        fill={ink}
                        fontSize={
                          hasBothTypes && !isCorner ? "0.52px" : undefined
                        }
                      >
                        {letter}
                      </text>
                    )}
                  </g>
                );
              })
            )}
          </g>
        );
      })}
    </StyledMap>
  );
};

export default LetterNet;
