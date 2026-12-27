import { createContext, useContext } from "react";
import { writeMoves } from "./wideLetters.js";

// Whether the screen is about a pyramid, where a small letter is the tip of a corner.
const TipsContext = createContext(false);

export const TipsProvider = TipsContext.Provider;

// Writes the moves of the puzzle on this screen. See writeMoves.
export const useWriteMoves = () => {
  const hasTips = useContext(TipsContext);
  return (moves) => writeMoves(moves, { hasTips });
};
