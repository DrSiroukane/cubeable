import { useMemo, useSyncExternalStore } from "react";
import { findHoldColours, getHold, subscribeToHold } from "./hold";
import { HoldContext } from "./useHoldColours";

// What is inside has the colours of the learner, if it is about solving blindfolded. The other
// lessons are about certain colours, such as the white cross.
const HoldProvider = ({ isBlind, children }) => {
  const hold = useSyncExternalStore(subscribeToHold, getHold);
  const colours = useMemo(
    () => (isBlind ? findHoldColours(hold) : null),
    [isBlind, hold]
  );
  return (
    <HoldContext.Provider value={colours}>{children}</HoldContext.Provider>
  );
};

export default HoldProvider;
