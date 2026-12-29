import { useEffect, useRef, useState } from "react";
import { useThreeAppActions } from "../../context";
import { ui } from "../../localization/words";
import { makeTimerScramble } from "../timer/timerScramble";
import { getKeptCube, keepCube } from "./keptCubes";

// Without a scramble, a few turns are only play. With more, somebody mixes it by hand.
const MAX_PLAY = 10;

// The cube that the app has scrambled for the user. isOn: false for a cube that comes from
// somewhere else, as its scramble is not the business of this screen.
export const useScramble = ({ isOn, cubeSize, playerState }) => {
  const threeAppActions = useThreeAppActions();
  const [kept] = useState(() => (isOn ? getKeptCube(cubeSize) : null));
  const [scramble, setScramble] = useState(kept?.scramble ?? null);
  // Whether the app has shown how to solve it.
  const [isHelped, setIsHelped] = useState(kept?.isHelped ?? false);
  // Then the user may have scrambled a real cube in the same way.
  const [wasShown, setWasShown] = useState(false);
  const [isMixing, setIsMixing] = useState(false);
  const isHere = useRef(false);
  const { direction, isSolved, hasSolution, hasLeftSolution } = playerState;
  const isHelping = hasSolution || hasLeftSolution;

  useEffect(() => {
    isHere.current = true;
    return () => {
      isHere.current = false;
    };
  }, []);

  useEffect(() => {
    if (!kept) return;
    threeAppActions.showSetup(kept.setup);
    if (kept.hasSolution) threeAppActions.solve();
  }, [threeAppActions, kept]);

  useEffect(() => {
    if (!isOn || direction !== 0) return;
    keepCube(
      cubeSize,
      scramble && !isSolved
        ? {
            scramble,
            setup: threeAppActions.getSetup(),
            isHelped,
            hasSolution: isHelping,
          }
        : null
    );
  }, [
    threeAppActions,
    isOn,
    cubeSize,
    playerState,
    direction,
    isSolved,
    isHelping,
    scramble,
    isHelped,
  ]);

  // Nothing is lost if the cube is solved, or still as it was at the start.
  const mayStartAgain = () => {
    const setup = threeAppActions.getSetup();
    const isTurned = scramble
      ? setup !== scramble
      : setup.split(" ").length > MAX_PLAY;
    const isStarted = wasShown || isHelping || isTurned;
    if (isSolved || !isStarted) return true;
    return window.confirm(ui.mix.confirm);
  };

  const start = (newScramble) => {
    threeAppActions.showSetup(newScramble ?? "");
    // It may have been turned upside down.
    threeAppActions.setSide("right", { isAgain: true });
    setScramble(newScramble);
    setIsHelped(false);
    setWasShown(false);
  };

  const mix = async () => {
    if (!mayStartAgain()) return;
    setIsMixing(true);
    const newScramble = await makeTimerScramble(cubeSize);
    // The user may have left the screen in the meantime.
    if (!isHere.current) return;
    start(newScramble);
    setIsMixing(false);
  };

  return {
    scramble,
    isMixing,
    isAlone: Boolean(scramble) && !isHelped,
    mix,
    // Says whether it was done.
    unmix: () => {
      const isSure = mayStartAgain();
      if (isSure) start(null);
      return isSure;
    },
    help: () => {
      setIsHelped(true);
      threeAppActions.solve();
    },
    noteShown: () => setWasShown(true),
  };
};
