import { useState } from "react";
import { IconButton } from "@mui/material";
import { StyledMove } from "../../ui/MovePlayer.styles";
import { ALL_LETTERS, LETTER_SETS } from "../../solvers/blindLetters";
import { ui } from "../../localization/words";
import {
  StyledBufferNote,
  StyledLetterKeys,
  StyledWritten,
} from "./Blind.styles";
import LessonText from "../../ui/LessonText";

const inPairs = (items) =>
  items.flatMap((item, index) =>
    index % 2 === 0 ? [items.slice(index, index + 2)] : []
  );

// The letters so far. isOpen: there is a place for the next one.
export const Written = ({ letters, isOpen, markOf }) => {
  const places = [
    ...letters.map((letter, index) => ({ letter, mark: markOf(index) })),
    ...(isOpen ? [{ letter: "?", mark: "next" }] : []),
  ];
  return (
    <StyledWritten
      dir="ltr"
      role="img"
      aria-label={ui.blind.written(letters.join(" "))}
    >
      {inPairs(places).map((pair, index) => (
        <span key={index}>
          {pair.map(({ letter, mark }, place) => (
            <span key={place} data-letter={mark}>
              {letter}
            </span>
          ))}
        </span>
      ))}
    </StyledWritten>
  );
};

// A key for every letter. Those of the start piece are never written. They keep their places,
// so that nobody misses them, and say why when they are tapped.
export const LetterKeys = ({ letterKind, onWrite }) => {
  const [isAsked, setIsAsked] = useState(false);
  const { isOfStart } = LETTER_SETS[letterKind];
  const ofBuffer = ALL_LETTERS.filter(isOfStart);
  const write = (letter) => {
    setIsAsked(isOfStart(letter));
    if (!isOfStart(letter)) onWrite(letter);
  };
  return (
    <>
      <StyledLetterKeys
        role="group"
        dir="ltr"
        aria-label={ui.blind.keys}
        data-columns={ALL_LETTERS.length / 3}
        data-wide-columns={ALL_LETTERS.length / 2}
        data-instead-of-words
      >
        {ALL_LETTERS.map((letter) => (
          <StyledMove
            key={letter}
            type="button"
            data-buffer={isOfStart(letter) || undefined}
            aria-label={
              isOfStart(letter)
                ? ui.blind.bufferKey(letter)
                : ui.blind.key(letter)
            }
            onClick={() => write(letter)}
          >
            {letter}
          </StyledMove>
        ))}
      </StyledLetterKeys>
      {isAsked && (
        <StyledBufferNote role="status">
          <LessonText>
            {ui.blind.bufferLetters(
              ofBuffer.map((letter) => `{${letter}}`).join(" ")
            )}
          </LessonText>
        </StyledBufferNote>
      )}
    </>
  );
};

export const RemoveButton = ({ disabled, onClick }) => (
  <IconButton
    aria-label={ui.blind.remove}
    title={ui.blind.remove}
    disabled={disabled}
    onClick={onClick}
  >
    ⌫
  </IconButton>
);
