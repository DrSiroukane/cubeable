import { useEffect } from "react";
import { Button, TextField, Typography } from "@mui/material";
import KeysHelp from "../../cube/KeysHelp";
import { StyledLessonText, StyledNote } from "../../ui/LessonPanel.styles";
import MoveList from "../../cube/MoveList";
import PlayerControls from "../../cube/PlayerControls";
import {
  StyledControls,
  StyledPanel,
  StyledRow,
  StyledWords,
} from "../../ui/Screen.styles";
import SolutionGuide from "../../cube/SolutionGuide";
import TurnButtons from "../../cube/TurnButtons";
import TurnKeysButton from "../../cube/TurnKeysButton";
import { useThreeAppActions } from "../../context";
import { prepareHugeInBackground } from "../../solvers/hugeInBackground";
import { own, timer, ui } from "../../localization/words";
import { useWriteMoves } from "../../localization/useWriteMoves";
import { usePieceFocus } from "../../cube/usePieceFocus";
import ScrambleButton from "./ScrambleButton";
import { getPlayerStatus } from "./playerStatus";
import { useScramble } from "./useScramble";
import { METHODS, chooseSolveMethod } from "../../cube/solveMethods";
import { useSolvingKeys } from "../../cube/useTurnKeys";
import { usePlayer } from "../../cube/usePlayer";
import { useFrontLabel } from "../../cube/useFrontLabel";
import { useWakeLock } from "../../ui/useWakeLock";
import { useHasMouse } from "../../ui/wide";
import RealCubeCheck from "../own/RealCubeCheck";
import { useRealCube } from "../own/useRealCube";
import Square1Figure from "../../puzzles/square1/Square1Figure";
import { SQUARE1 } from "../../puzzles/square1/square1Moves";
import { getOther, getWordsOf, isOther } from "../../puzzles/puzzles";

const MethodPicker = ({ cubeSize, value, disabled, onChange }) => (
  <TextField
    id="method"
    select
    size="small"
    label={ui.method}
    disabled={disabled}
    value={value}
    onChange={(event) => {
      onChange(event.target.value);
      // Let the keyboard turn the cube again.
      event.target.blur();
    }}
    slotProps={{ select: { native: true } }}
  >
    {METHODS[cubeSize].map((method) => (
      <option key={method} value={method}>
        {ui.methods[method]}
      </option>
    ))}
  </TextField>
);

// isOwnCube: the user typed in its colours, so the app must not mix it.
// isReplay: it is a mix of the timer, which the user may want to do again.
const MovePlayer = ({
  isOwnCube = false,
  isReplay = false,
  onChangeColours,
}) => {
  const threeAppActions = useThreeAppActions();
  const writeMoves = useWriteMoves();
  const { settings, playerState } = usePlayer();
  const isSolving = settings.scrambleEnabled;
  const { cubeSize } = settings;
  const hasCornerTurns = Boolean(getOther(cubeSize)?.turnsCorners);
  const isSquare1 = cubeSize === SQUARE1;
  const { hasSolution, hasLeftSolution, notations, currentIndex } = playerState;
  const keys = useSolvingKeys(hasSolution || hasLeftSolution);
  const mixed = useScramble({
    isOn: !isOwnCube && !isReplay,
    cubeSize,
    playerState,
  });
  const isBusy = isSolving || mixed.isMixing;
  const realCube = useRealCube({ isOn: isOwnCube, cubeSize, playerState });
  const litIds = usePieceFocus({
    cubeSize,
    playerState,
    isPlain: realCube.isAsking,
    isSolving: true,
  });
  const hasMouse = useHasMouse();
  const isLong = cubeSize === 5 && settings.solveMethod === "computer";
  useEffect(() => {
    if (isLong) prepareHugeInBackground();
  }, [isLong]);
  useWakeLock(isOwnCube || isReplay);
  useFrontLabel(
    isOwnCube ||
      isReplay ||
      // Nobody would know what is in front.
      isOther(cubeSize) ||
      settings.solveMethod === "beginner"
  );

  if (realCube.isAsking) {
    return (
      <>
        <Square1Figure pieces={playerState.cube} />
        <RealCubeCheck
          realCube={realCube}
          playerState={playerState}
          cubeSize={cubeSize}
          onChangeColours={onChangeColours}
        />
      </>
    );
  }

  const panel = (
    <StyledPanel>
      <StyledWords>
        <Typography
          variant="subtitle1"
          component="p"
          aria-live="polite"
          sx={{ textAlign: "center" }}
        >
          {mixed.isMixing
            ? timer.mixing
            : getPlayerStatus(playerState, {
                isSolving,
                hasMouse,
                isAlone: mixed.isAlone,
                writeMoves,
              })}
        </Typography>
        {isSolving && isLong && (
          <Typography variant="body2" sx={{ textAlign: "center" }}>
            {ui.status.solvingLong}
          </Typography>
        )}
        {isOwnCube && playerState.isSolved && (
          <Typography sx={{ textAlign: "center" }}>
            {getWordsOf(own, cubeSize)?.finished ?? own.finished}
          </Typography>
        )}
        {isReplay && hasSolution && playerState.position === 0 && (
          <Typography variant="body2" sx={{ textAlign: "center" }}>
            {getWordsOf(timer, cubeSize)?.replay ?? timer.times.replay}
          </Typography>
        )}
        {playerState.solutionParts.length > 0 && (
          <SolutionGuide playerState={playerState} />
        )}
        {hasLeftSolution && (
          <StyledNote data-note role="status">
            <StyledLessonText>{ui.leftSolution.text}</StyledLessonText>
            <Button
              variant="outlined"
              sx={{ mt: 1 }}
              onClick={threeAppActions.returnToSolution}
            >
              {ui.leftSolution.back}
            </Button>
          </StyledNote>
        )}
        {!hasSolution && !hasLeftSolution && (
          <KeysHelp
            hasTurns
            hasCornerTurns={hasCornerTurns}
            isSquare1={isSquare1}
          />
        )}
      </StyledWords>
      <StyledControls>
        <MoveList playerState={playerState} isTall={!keys.isOpen} />
        <StyledRow>
          <PlayerControls
            playerState={playerState}
            animationSpeed={settings.animationSpeed}
          >
            <TurnKeysButton keys={keys} />
          </PlayerControls>
          {/* Away from the moves of the solution, to not take one for the other. */}
          {keys.isOpen && (
            <TurnButtons
              disabled={isSolving}
              cubeSize={settings.cubeSize}
              hasFastLayers={["fast", "full"].includes(settings.solveMethod)}
              isComputer={settings.solveMethod === "computer"}
              turnMode={settings.turnMode}
              nextMove={hasSolution ? notations[currentIndex] : undefined}
            />
          )}
          <StyledRow as="span" style={{ width: "auto", rowGap: "0.75rem" }}>
            {isOwnCube && (
              <Button onClick={onChangeColours}>
                {getWordsOf(own, cubeSize)?.changeColours ?? own.changeColours}
              </Button>
            )}
            {!isOwnCube && !isReplay && (
              <Button variant="contained" disabled={isBusy} onClick={mixed.mix}>
                {ui.scramble}
              </Button>
            )}
            {mixed.scramble && !isBusy && (
              <ScrambleButton
                cubeSize={cubeSize}
                scramble={mixed.scramble}
                onShow={mixed.noteShown}
                onUnmix={mixed.unmix}
              />
            )}
            <Button
              variant="outlined"
              disabled={
                isBusy || playerState.isSolved || playerState.hasSolution
              }
              onClick={mixed.help}
            >
              {ui.solve}
            </Button>
            {METHODS[settings.cubeSize].length > 1 && (
              <MethodPicker
                cubeSize={settings.cubeSize}
                value={settings.solveMethod}
                disabled={isSolving}
                onChange={(method) => {
                  realCube.keepConfirmed();
                  chooseSolveMethod(cubeSize, method);
                  threeAppActions.setSolveMethod(method);
                }}
              />
            )}
          </StyledRow>
        </StyledRow>
      </StyledControls>
    </StyledPanel>
  );
  return (
    <>
      <Square1Figure pieces={playerState.cube} lit={litIds} />
      {panel}
    </>
  );
};

export default MovePlayer;
