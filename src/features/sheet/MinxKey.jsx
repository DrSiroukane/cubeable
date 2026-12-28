// What the moves of a Megaminx mean, with pictures instead of long sentences.
import LessonText from "../../ui/LessonText";
import { sheet } from "../../localization/words";
import MinxPicture from "../../puzzles/megaminx/MinxPicture";
import { MINX_SIDES } from "../../puzzles/megaminx/minxTurns";
import { ALL_MINX_STICKERS } from "../../puzzles/megaminx/minxStages";
import { StyledKey } from "./Sheet.styles";

const LETTERS = MINX_SIDES.filter((side) => "UFRLHJ".includes(side));
const RIGHT_LAYER = ALL_MINX_STICKERS.filter((name) => name.includes("R"));

const MinxKey = () => {
  const { letters, moves } = sheet.megaminx;
  return (
    <StyledKey>
      <MinxPicture
        setup=""
        shown={ALL_MINX_STICKERS}
        look="front"
        letters={LETTERS}
      />
      <ul>
        {Object.entries(letters).map(([letter, text]) => (
          <li key={letter}>
            <LessonText>{`\`${letter}\` ${text}`}</LessonText>
          </li>
        ))}
      </ul>
      {["side", "back"].map((turn) => (
        <figure key={turn}>
          <MinxPicture setup="" shown={RIGHT_LAYER} look="side" turn={turn} />
          <figcaption>
            <LessonText>{moves[turn]}</LessonText>
          </figcaption>
        </figure>
      ))}
      <figure>
        <MinxPicture setup="R2'" shown={RIGHT_LAYER} look="side" turn="side" />
        <figcaption>
          <LessonText>{moves.twice}</LessonText>
        </figcaption>
      </figure>
    </StyledKey>
  );
};

export default MinxKey;
