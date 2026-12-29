import { StyledMove } from "../../ui/MovePlayer.styles";
import { StyledLetterKeys } from "../blind/Blind.styles";

// Letters to choose from. getChosen: reads them again, as two quick taps can come before a
// render.
const LetterKeys = ({
  label,
  columns,
  letters,
  chosen,
  getChosen,
  onChange,
}) => (
  <StyledLetterKeys
    role="group"
    dir="ltr"
    aria-label={label}
    data-columns={columns}
  >
    {letters.map((letter) => (
      <StyledMove
        key={letter}
        type="button"
        aria-pressed={chosen.includes(letter)}
        onClick={() => {
          const current = getChosen();
          onChange(
            current.includes(letter)
              ? current.replace(letter, "")
              : current + letter
          );
        }}
      >
        {letter}
      </StyledMove>
    ))}
  </StyledLetterKeys>
);

export default LetterKeys;
