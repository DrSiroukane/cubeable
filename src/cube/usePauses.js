import { useEffect, useSyncExternalStore } from "react";
import { useThreeAppActions } from "../context";
import { findPauses } from "../solvers/pauses";
import { getWatching, subscribeToWatching } from "./watching";

const NONE = { stops: [], rests: [] };

const parse = (positions) =>
  positions ? positions.split(",").map(Number) : [];

// Tells the player where to pause.
// groups: the moves of a step in parts. checks: where the app asks about a real cube,
// which are stops that nobody can switch off.
export const usePauses = ({ playerState, groups, checks }) => {
  const threeAppActions = useThreeAppActions();
  const { hasPauses } = useSyncExternalStore(subscribeToWatching, getWatching);
  const { hasSolution, solutionParts, notations } = playerState;
  const pauses =
    hasPauses && hasSolution
      ? findPauses({ solutionParts, notations, groups })
      : NONE;
  const stops = (checks ?? pauses.stops).join();
  const rests = pauses.rests.join();

  useEffect(() => {
    threeAppActions.setPauses({ stops: parse(stops), rests: parse(rests) });
  }, [threeAppActions, stops, rests]);
};
