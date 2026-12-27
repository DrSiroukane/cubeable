import { Typography } from "@mui/material";
import { StyledLessonText, StyledNote } from "../ui/LessonPanel.styles";
import LessonText from "../ui/LessonText";
import FinishedStage from "./FinishedStage";
import { StyledMove, StyledStageButtons } from "../ui/MovePlayer.styles";
import { useThreeAppActions } from "../context";
import { explanations, lessons, ui } from "../localization/words";
import { getGroupIndex, getGroupRange } from "../solvers/moveGroups";
import { findFinishedStage } from "../solvers/pauses";
import { getStagesOf } from "../solvers/stages";

// Explains the current part of a solution, and lets the user jump to a stage.
const SolutionGuide = ({ playerState }) => {
  const threeAppActions = useThreeAppActions();
  const { solutionParts, notations } = playerState;
  const groups = solutionParts.map(({ moves }) => moves);
  // lesson: whose title says it better than that of the whole stage.
  const {
    stage,
    note,
    lesson = stage,
  } = solutionParts[getGroupIndex(groups, playerState)];
  const stages = getStagesOf(solutionParts.map((part) => part.stage));
  const usedStages = stages.filter(({ id }) =>
    solutionParts.some((part) => part.stage === id)
  );

  const goToStage = (id) => {
    const index = solutionParts.findIndex((part) => part.stage === id);
    threeAppActions.seek(getGroupRange(groups, index, notations).start);
  };

  const finished = findFinishedStage(playerState);

  return (
    <StyledNote data-note>
      {finished && <FinishedStage stage={finished} hasNext />}
      <StyledStageButtons>
        <Typography variant="subtitle2" component="h2">
          {lessons[lesson].title}
        </Typography>
        {usedStages.length > 1 && (
          <div role="group" aria-label={ui.stages}>
            {usedStages.map(({ id }) => {
              const { title } = lessons[id];
              return (
                <StyledMove
                  key={id}
                  type="button"
                  title={title}
                  aria-label={ui.goToStage(title)}
                  aria-current={id === stage ? "step" : undefined}
                  onClick={() => goToStage(id)}
                >
                  {stages.findIndex((other) => other.id === id) + 1}
                </StyledMove>
              );
            })}
          </div>
        )}
      </StyledStageButtons>
      <StyledLessonText aria-live="polite">
        <LessonText>{explanations[note.id](note)}</LessonText>
      </StyledLessonText>
    </StyledNote>
  );
};

export default SolutionGuide;
