import { useMemo } from "react";
import { timer } from "../../localization/words";
import Square1Picture from "../../puzzles/square1/Square1Picture";
import { makeCube } from "../../puzzles/square1/square1Moves";

// Both layers of the scrambled Square-1, to compare with a real one. marked: the ids of the
// pieces to look at, which get a rim.
const Square1Net = ({ scramble, marked }) => {
  const pieces = useMemo(() => makeCube(scramble), [scramble]);
  return (
    <Square1Picture
      pieces={pieces}
      lit={marked}
      label={timer.square1.picture}
      isWide
      hasMiddle
    />
  );
};

export default Square1Net;
