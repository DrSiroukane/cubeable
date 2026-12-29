import { createContext, useContext } from "react";

export const HoldContext = createContext(null);

// The colour on each side for solving blindfolded, or null where they are as everywhere:
// { U: "D", ... } if white is on top.
export const useHoldColours = () => useContext(HoldContext);
