import LessonText from "../../ui/LessonText";
import { sheet } from "../../localization/words";
import Square1Picture from "../../puzzles/square1/Square1Picture";
import {
  SOLVED_STATE,
  getNameOfCode,
} from "../../puzzles/square1/square1Moves";
import { ALL_SQUARE1_STICKERS } from "../../puzzles/square1/square1Stages";
import { StyledKey } from "./Sheet.styles";

const { top, bottom } = SOLVED_STATE;
const RIGHT_HALF = [...new Set(top.slice(0, 6) + bottom.slice(0, 6))].map(
  getNameOfCode
);

const PICTURES = {
  top: { layers: "U", hasTurn: true },
  bottom: { layers: "D", hasTurn: true },
  slash: { shown: RIGHT_HALF, isWide: true },
};

// What the numbers and the slash of a Square-1 mean.
const Square1Key = () => (
  <StyledKey>
    <Square1Picture setup="" shown={ALL_SQUARE1_STICKERS} isWide hasMiddle />
    <ul>
      {sheet.square1.signs.map((text) => (
        <li key={text}>
          <LessonText>{text}</LessonText>
        </li>
      ))}
    </ul>
    {Object.entries(sheet.square1.moves).map(([id, text]) => (
      <figure key={id}>
        <Square1Picture setup="" {...PICTURES[id]} />
        <figcaption>
          <LessonText>{text}</LessonText>
        </figcaption>
      </figure>
    ))}
  </StyledKey>
);

export default Square1Key;
