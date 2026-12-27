// Here the user types in a real Square-1. Its layers do not have the same places all the
// time, so it goes piece after piece, and not colour after colour.
import { useState } from "react";
import { Button, Typography } from "@mui/material";
import { StyledLessonText } from "../../ui/LessonPanel.styles";
import LessonText from "../../ui/LessonText";
import { StyledRow } from "../../ui/Screen.styles";
import { FIGURE_COLOURS } from "../../ui/figureColours";
import { own } from "../../localization/words";
import { StyledHowTo, StyledOwnButtons } from "./OwnCubeScreen.styles";
import { Sign } from "../../ui/signs/Sign";
import { StyledChoice, StyledLayers } from "./OwnSquare1.styles";
import { getColourOfSide } from "../../puzzles/square1/square1Colours";
import {
  drawCut,
  drawMiddle,
  drawPiece,
} from "../../puzzles/square1/drawSquare1";
import {
  NUM_PIECES,
  ROWS,
  STRAIGHT,
  TURNED,
  fits,
  isEntryFull,
  placePieces,
} from "../../puzzles/square1/square1Entry";
import {
  UNITS,
  getNameOfCode,
  isCorner,
} from "../../puzzles/square1/square1Moves";

const DARK = "#1b1f26";

// As far as the tip of a corner that stands out.
const SIZE = 1.95;
const MIDDLES = { U: 0, D: 2 * SIZE };

const Piece = ({ drawing: { body, stickers } }) => (
  <>
    <polygon points={body} fill={DARK} stroke={DARK} strokeWidth={0.08} />
    {stickers.map(({ letter, points, middle }, index) => (
      <g key={letter}>
        <polygon
          points={points}
          fill={FIGURE_COLOURS[getColourOfSide(letter)]}
        />
        <Sign
          letter={getColourOfSide(letter)}
          x={middle[0]}
          y={middle[1]}
          size={index === 0 ? 0.55 : 0.3}
        />
      </g>
    ))}
  </>
);

const describePiece = (code) =>
  [...getNameOfCode(code)]
    .map((letter) => own.colours[getColourOfSide(letter)])
    .join(own.comma);

const Layer = ({ layer, placed, next, chosen, onChoose }) => {
  const first = placed.findIndex((piece) => piece.layer === layer);
  const pieces = placed.filter((piece) => piece.layer === layer);
  const numFilled = pieces.reduce(
    (sum, { code }) => sum + (isCorner(code) ? 2 : 1),
    0
  );
  const [from, to] = drawCut(layer);
  return (
    <g transform={`translate(${MIDDLES[layer]} 0)`}>
      {Array.from({ length: UNITS - numFilled }, (_, index) => {
        const start = numFilled + index;
        const { body } = drawPiece({ name: "UF", layer, start });
        const isNext = next?.layer === layer && next.start === start;
        return (
          <polygon
            key={start}
            points={body}
            {...{ [isNext ? "data-next" : "data-empty"]: true }}
          />
        );
      })}
      {pieces.map((piece, index) => {
        const drawing = drawPiece(piece);
        const number = first + index;
        return (
          <g
            key={piece.code}
            role="button"
            tabIndex={0}
            aria-label={own.sticker(number + 1, describePiece(piece.code))}
            aria-pressed={chosen === number}
            onClick={() => onChoose(number)}
            onKeyDown={(event) => {
              if (![" ", "Enter"].includes(event.key)) return;
              event.preventDefault();
              onChoose(number);
            }}
          >
            <Piece drawing={drawing} />
          </g>
        );
      })}
      {placed[chosen]?.layer === layer && (
        <polygon data-rim points={drawPiece(placed[chosen]).body} />
      )}
      <line
        x1={from[0]}
        y1={from[1]}
        x2={to[0]}
        y2={to[1]}
        stroke="var(--cut, #00b8d4)"
        strokeWidth={0.07}
        strokeDasharray="0.17 0.12"
      />
    </g>
  );
};

// The way the user sees a piece in front: from above, or with the puzzle tipped back.
const PIECE_BOXES = { U: "-1.05 -0.1 2.1 2", D: "-1.05 -1.9 2.1 2" };

const PieceButton = ({ code, layer, isUsed, isBlocked, onChoose }) => (
  <button
    type="button"
    aria-label={describePiece(code)}
    aria-disabled={isBlocked}
    disabled={isUsed}
    onClick={() => onChoose(code)}
  >
    <svg viewBox={PIECE_BOXES[layer]} aria-hidden>
      <Piece
        drawing={drawPiece({
          name: getNameOfCode(code),
          layer,
          start: isCorner(code) ? -0.5 : 0,
        })}
      />
    </svg>
  </button>
);

// The middle layer from the front.
const Middle = ({ isTurned }) => (
  <svg viewBox="-0.03 -0.05 1.06 0.4" aria-hidden>
    {drawMiddle(isTurned).map(({ letter, from, to }, index) => (
      <rect
        key={index}
        x={from + 0.01}
        y={0}
        width={to - from - 0.02}
        height={0.3}
        rx={0.03}
        fill={FIGURE_COLOURS[getColourOfSide(letter)]}
        stroke={DARK}
        strokeWidth={0.02}
      />
    ))}
  </svg>
);

const swap = (entries, one, other) =>
  entries.map((old, index) => {
    if (index === one) return entries[other];
    return index === other ? entries[one] : old;
  });

// stickers: what square1Entry.js reads. onChange: gets all of it.
const OwnSquare1 = ({ stickers: entries, onChange, onClear, onSolve }) => {
  const words = own.square1;
  const { placed, next } = placePieces(entries);
  const isFull = isEntryFull(entries);
  const [isHeld, setIsHeld] = useState(placed.length > 0);
  // The number of a piece in the picture that is wrong.
  const [chosen, setChosen] = useState(null);
  const [problem, setProblem] = useState(null);
  const [isSolving, setIsSolving] = useState(false);

  const put = (index, code) => {
    onChange(entries.map((old, one) => (one === index ? code : old)));
    setChosen(null);
    setProblem(null);
  };

  const choosePlaced = (number) => {
    setProblem(null);
    if (chosen === null || chosen === number) {
      setChosen(chosen === number ? null : number);
      return;
    }
    // Two of the same size can simply change places.
    const [one, other] = [chosen, number].map((index) => placed[index].code);
    if (isCorner(one) === isCorner(other)) {
      onChange(swap(entries, chosen, number));
      setChosen(null);
    } else {
      setChosen(number);
    }
  };

  const isBlocked = (code) =>
    chosen === null
      ? !next || !fits(code, next)
      : isCorner(code) !== isCorner(placed[chosen].code);

  const choosePiece = (code) => {
    if (isBlocked(code)) {
      setProblem(chosen === null ? "overCut" : "otherSize");
      return;
    }
    put(chosen ?? placed.length, code);
  };

  const undo = () => {
    // The answer about the middle layer goes first.
    const last = entries.findLastIndex(Boolean);
    put(last, null);
  };

  const clear = () => {
    if (!window.confirm(words.confirmClear)) return;
    onClear();
    setChosen(null);
    setProblem(null);
    setIsHeld(false);
  };

  const solve = async () => {
    setIsSolving(true);
    // So that the button can say so before.
    await new Promise((resolve) => setTimeout(resolve, 50));
    try {
      await onSolve();
    } catch (error) {
      console.error("Failed to solve this Square-1:", error);
      setProblem("failed");
    }
    setIsSolving(false);
  };

  const getStep = () => {
    if (!isHeld) return "hold";
    if (chosen !== null) return next ? "correct" : "swap";
    if (next) return next.layer === "U" ? "upper" : "lower";
    return isFull ? "compare" : "middle";
  };
  const step = getStep();
  const layer = (chosen === null ? next : placed[chosen])?.layer ?? "U";
  // When all of them are in the picture, there is nothing left to choose from.
  const isAtPieces = isHeld && Boolean(next);

  return (
    <>
      {isHeld && (
        <StyledLayers dir="ltr">
          <svg
            viewBox={`${-SIZE} ${-SIZE} ${4 * SIZE} ${2 * SIZE}`}
            role="group"
            aria-label={words.layers}
          >
            {[..."UD"].map((one) => (
              <Layer
                key={one}
                layer={one}
                placed={placed}
                next={isHeld && chosen === null ? next : null}
                chosen={chosen}
                onChoose={choosePlaced}
              />
            ))}
          </svg>
        </StyledLayers>
      )}
      <StyledHowTo data-wrong={Boolean(problem)} aria-live="polite">
        <Typography variant="subtitle1" component="h2">
          {problem ? own.problems.title : words.steps[step].title}
        </Typography>
        <StyledLessonText>
          <LessonText>
            {problem
              ? (words.problems[problem] ?? own.problems[problem])
              : words.steps[step].text}
          </LessonText>
        </StyledLessonText>
      </StyledHowTo>
      {isAtPieces && (
        <StyledChoice dir="ltr" role="group" aria-label={words.pieces}>
          {ROWS.flat().map((code) => (
            <PieceButton
              key={code}
              code={code}
              layer={layer}
              isUsed={entries.includes(code)}
              isBlocked={isBlocked(code)}
              onChoose={choosePiece}
            />
          ))}
        </StyledChoice>
      )}
      {isHeld && !isAtPieces && (
        <StyledChoice
          data-count="2"
          role="group"
          aria-label={words.middleLayer}
        >
          {[STRAIGHT, TURNED].map((one) => (
            <button
              key={one}
              type="button"
              aria-pressed={entries[NUM_PIECES] === one}
              onClick={() => put(NUM_PIECES, one)}
            >
              <Middle isTurned={one === TURNED} />
              {words.middle[one]}
            </button>
          ))}
        </StyledChoice>
      )}
      {!isHeld && (
        <StyledChoice data-count="2">
          {[false, true].map((isTurned) => (
            <div key={isTurned}>
              <Middle isTurned={isTurned} />
              {isTurned ? words.orLikeThis : words.likeThis}
            </div>
          ))}
        </StyledChoice>
      )}
      <StyledOwnButtons>
        <StyledRow data-spread="true">
          <Button onClick={clear}>{own.clear}</Button>
          {placed.length > 0 && <Button onClick={undo}>{words.undo}</Button>}
          {!isHeld && (
            <Button variant="contained" onClick={() => setIsHeld(true)}>
              {words.ready}
            </Button>
          )}
          {isFull && (
            <Button variant="contained" disabled={isSolving} onClick={solve}>
              {isSolving ? own.solving : own.solve}
            </Button>
          )}
        </StyledRow>
      </StyledOwnButtons>
    </>
  );
};

export default OwnSquare1;
