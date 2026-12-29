import { Fragment } from "react";
import {
  StyledLetter,
  StyledLetterAndSign,
  StyledPartOfText,
} from "./LessonPanel.styles";
import { splitAlgorithm } from "../lessons/algorithmParts";
import { changeColours } from "../localization/holdWords";
import { markParagraphs, markWords } from "../localization/markWords";
import { marks } from "../localization/words";
import { useWriteMoves } from "../localization/useWriteMoves";
import { useHoldColours } from "./useHoldColours";

// Longer algorithms get brackets, to be easier to remember.
const Moves = ({ children }) => {
  const writeMoves = useWriteMoves();
  const parts = splitAlgorithm(children);
  if (parts.every(({ notations }) => notations.length === 1)) {
    return writeMoves(children);
  }
  // The moves of a Square-1 have brackets of their own.
  if (children.includes("(")) {
    return parts
      .map(({ notations, times }) => {
        const moves = notations.join(" ");
        return times > 1 ? `(${moves})×${times}` : moves;
      })
      .join(" ");
  }
  return parts.map(({ start, notations, times, colour }, index) => {
    const moves = writeMoves(notations.join(" "));
    const isInBrackets = notations.length > 1 && parts.length > 1;
    return (
      <Fragment key={start}>
        {index > 0 && " "}
        <StyledPartOfText data-colour={colour}>
          {isInBrackets ? `(${moves})` : moves}
        </StyledPartOfText>
        {times > 1 && `×${times}`}
      </Fragment>
    );
  });
};

// The moves of a Square-1 are often wider than the text, and so are very long algorithms.
// They flow with it, as the full stop after a block of two rows would be alone in the next
// one.
const isLongInRow = (moves) =>
  moves.length > (moves.includes("(") ? 24 : 36) || undefined;

// A comma or a full stop after a letter stays on the line of that letter.
const SIGN_AT_START = /^[\u00a0\u202f]?[.,:;!?)،؛؟]/;
const getSign = (part) => part?.text.match(SIGN_AT_START)?.[0] ?? "";

const MarkedWords = ({ parts }) =>
  parts.map(({ text, isMoves, isLetter, colour, isKeyWord }, index) => {
    if (isMoves) {
      const isLong = isLongInRow(text);
      const sign = isLong ? "" : getSign(parts[index + 1]);
      const code = (
        <code dir="ltr" data-is-long={isLong}>
          <Moves>{text}</Moves>
        </code>
      );
      return sign ? (
        <StyledLetterAndSign key={index}>
          {code}
          {sign}
        </StyledLetterAndSign>
      ) : (
        <Fragment key={index}>{code}</Fragment>
      );
    }
    if (isLetter) {
      return (
        <StyledLetterAndSign key={index}>
          <StyledLetter>{text}</StyledLetter>
          {getSign(parts[index + 1])}
        </StyledLetterAndSign>
      );
    }
    if (colour) {
      return (
        <b key={index} data-colour={colour}>
          {text}
        </b>
      );
    }
    if (isKeyWord) return <strong key={index}>{text}</strong>;
    const prev = parts[index - 1];
    const hadBoundSign =
      prev?.isLetter || (prev?.isMoves && !isLongInRow(prev.text));
    return hadBoundSign ? text.slice(getSign({ text }).length) : text;
  });

// About solving blindfolded, the texts name the colours of the learner.
const useColours = () => {
  const colours = useHoldColours();
  return (text) =>
    colours ? changeColours(text, colours, marks.language) : text;
};

// Shows the parts between backticks as moves, and colours in their own colour.
const LessonText = ({ children }) => {
  const change = useColours();
  return <MarkedWords parts={markWords(change(children), marks)} />;
};

// The words of a step, which also has the words to learn in bold.
export const LessonParagraphs = ({ texts }) => {
  const change = useColours();
  return markParagraphs(texts.map(change), marks).map((parts, index) => (
    <p key={index}>
      <MarkedWords parts={parts} />
    </p>
  ));
};

export default LessonText;
