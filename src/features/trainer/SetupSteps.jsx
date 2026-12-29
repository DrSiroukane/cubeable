import { Button } from "@mui/material";
import { useThreeAppActions } from "../../context";
import { trainer, ui } from "../../localization/words";
import { LETTER_SETS } from "../../solvers/blindLetters";
import { BLIND_WAYS } from "../../solvers/blindSolver";
import { StyledLessonText, StyledNote } from "../../ui/LessonPanel.styles";
import LessonText from "../../ui/LessonText";
import { StyledSetupSteps } from "./SetupSteps.styles";
import { getSetupProgress, getSwapSpot } from "./setupProgress";

// The setup, a button that makes the whole swap, and the way back. children: the keys, which
// make room when a setup was wrong.
const SetupSteps = ({ trainerCase, setup, playerState, isDone, children }) => {
  const threeAppActions = useThreeAppActions();
  const { letterKind, letters } = trainerCase;
  const { part, isWrong } = getSetupProgress(trainerCase, setup, playerState);
  const words = trainer.setups;
  const getState = (own) => (!isDone && own === part ? "step" : undefined);
  const makeSwap = () =>
    BLIND_WAYS[letterKind].swap
      .split(" ")
      .forEach((move) => threeAppActions.turn(move));

  const hasFailed = isWrong && part === "back" && !isDone;
  return (
    <>
      {hasFailed ? (
        <StyledNote data-note data-status="wrong" role="status">
          <StyledLessonText>
            <LessonText>
              {words.wrong(
                letters,
                getSwapSpot(letterKind),
                LETTER_SETS[letterKind].START_LETTER
              )}
            </LessonText>
          </StyledLessonText>
        </StyledNote>
      ) : (
        children
      )}
      <StyledSetupSteps aria-label={words.steps}>
        <li aria-current={getState("setup")}>{words.before}</li>
        <li aria-current={getState("swap")}>
          <Button
            variant={part === "setup" ? "contained" : "outlined"}
            disabled={isDone}
            onClick={makeSwap}
          >
            {letterKind === "corners" ? words.swap : ui.blind.bothT.swapT}
          </Button>
        </li>
        <li aria-current={getState("back")}>{words.back}</li>
      </StyledSetupSteps>
    </>
  );
};

export default SetupSteps;
