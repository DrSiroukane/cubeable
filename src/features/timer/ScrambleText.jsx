import { Typography } from "@mui/material";
import { MEGAMINX } from "../../puzzles/megaminx/minxMoves";
import { PYRAMID } from "../../puzzles/pyramid/pyramidMoves";
import { SQUARE1 } from "../../puzzles/square1/square1Moves";
import { PYRAMID_FONT } from "./Timer.styles";

// A Megaminx has seven lines, each with a turn of the top at its end.
const writeScramble = (cubeSize, scramble) =>
  cubeSize === MEGAMINX ? scramble.replace(/(U'?) /g, "$1\n") : scramble;

// The moves of a scramble, big enough to follow them with a cube in both hands.
// children: what is there instead as long as there is none.
const ScrambleText = ({ cubeSize, scramble, label, children }) => (
  <Typography
    aria-label={label}
    role="group"
    dir={scramble ? "ltr" : undefined}
    sx={{
      fontSize: cubeSize > 3 ? "1rem" : "1.35rem",
      lineHeight: cubeSize > 3 ? 1.3 : 1.4,
      wordSpacing: "0.3em",
      ...(cubeSize === SQUARE1 && {
        fontSize: "1.1rem",
        wordSpacing: "0.15em",
      }),
      ...(cubeSize === MEGAMINX && {
        fontSize: { xs: "0.8rem", sm: "1rem" },
        letterSpacing: "0.04em",
        wordSpacing: "0.1em",
        whiteSpace: "pre-line",
        fontVariantNumeric: "tabular-nums",
      }),
      ...(cubeSize === PYRAMID && {
        fontSize: "1.2rem",
        fontFamily: PYRAMID_FONT,
        wordSpacing: 0,
      }),
    }}
  >
    {scramble ? writeScramble(cubeSize, scramble) : children}
  </Typography>
);

export default ScrambleText;
