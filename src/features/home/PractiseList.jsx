import { ExpandMore as ExpandMoreIcon } from "@mui/icons-material";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Card,
  List,
  Typography,
} from "@mui/material";
import {
  BLIND_PUZZLES,
  EXERCISES,
  NORMAL_PUZZLES,
  PUZZLES,
  PUZZLE_LEVELS,
  getPuzzle,
  isExtra,
} from "../../lessons/lessons";
import { app, lessons as lessonTexts, ui } from "../../localization/words";
import { WIDE, useIsDesktop } from "../../ui/wide";
import { StyledPartHeader } from "../../ui/Home.styles";
import LevelList from "./LevelList";
import PuzzleRow, { PuzzleTitle } from "./PuzzleRow";
import StepRow from "../../ui/StepRow";
import { getPuzzleName } from "../../ui/puzzleName";

export const ExerciseList = ({ steps, doneSteps, onOpenStep }) => (
  <List
    disablePadding
    sx={{
      [WIDE]: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(20rem, 1fr))",
      },
    }}
  >
    {steps.map((step) => {
      const text = lessonTexts[step.lesson.id];
      return (
        <StepRow
          key={step.key}
          title={text.title}
          details={text.steps[step.id].title}
          isDone={doneSteps.includes(step.key)}
          onClick={() => onOpenStep(step)}
        />
      );
    })}
  </List>
);

const getExercises = (level) =>
  EXERCISES.filter(({ lesson }) => lesson.level === level);

const countDone = (steps, doneSteps) =>
  steps.filter(({ key }) => doneSteps.includes(key)).length;

const describeExercises = (steps, doneSteps) =>
  app.exercisesDone(countDone(steps, doneSteps), steps.length);

const describePuzzle = (puzzle, doneSteps) => {
  // The same as on the Learn tab: nobody has to do the extra levels.
  const steps = EXERCISES.filter(
    ({ lesson }) => getPuzzle(lesson) === puzzle && !isExtra(lesson)
  );
  return {
    puzzle,
    details: describeExercises(steps, doneSteps),
    part: countDone(steps, doneSteps) / steps.length,
  };
};

// The levels of a puzzle. The one to go on with is open.
const PuzzleExercises = ({ puzzle, doneSteps, onOpenStep }) => {
  const levels = PUZZLE_LEVELS[puzzle];
  const current = levels.find((level) => {
    const steps = getExercises(level);
    return countDone(steps, doneSteps) < steps.length;
  });
  return levels.map((level) => (
    <Accordion
      key={level}
      defaultExpanded={level === (current ?? levels[0])}
      disableGutters
      elevation={0}
      slotProps={{ transition: { unmountOnExit: true } }}
    >
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <div>
          <Typography>{ui.levels[level]}</Typography>
          <Typography variant="body2" color="text.secondary">
            {describeExercises(getExercises(level), doneSteps)}
          </Typography>
        </div>
      </AccordionSummary>
      <AccordionDetails sx={{ p: 0 }}>
        <ExerciseList
          steps={getExercises(level)}
          doneSteps={doneSteps}
          onOpenStep={onOpenStep}
        />
      </AccordionDetails>
    </Accordion>
  ));
};

// Every exercise of the lessons, puzzle by puzzle.
// firstPuzzle: the one that a computer shows first.
const PractiseList = ({ firstPuzzle, ...props }) => {
  const { doneSteps } = props;
  const isDesktop = useIsDesktop();

  if (isDesktop)
    return (
      <Card sx={{ overflow: "clip" }}>
        <LevelList
          levels={PUZZLES.map((puzzle) => ({
            level: puzzle,
            name: getPuzzleName(puzzle),
            title: <PuzzleTitle {...describePuzzle(puzzle, doneSteps)} />,
            heading: puzzle === BLIND_PUZZLES[0] ? app.blindfolded : null,
          }))}
          firstLevel={firstPuzzle}
        >
          {(puzzle) => <PuzzleExercises puzzle={puzzle} {...props} />}
        </LevelList>
      </Card>
    );

  const showRow = (puzzle) => (
    <PuzzleRow key={puzzle} {...describePuzzle(puzzle, doneSteps)}>
      <PuzzleExercises puzzle={puzzle} {...props} />
    </PuzzleRow>
  );
  return (
    <>
      <Card>{NORMAL_PUZZLES.map(showRow)}</Card>
      <StyledPartHeader>
        <Typography variant="h6" component="h2">
          {app.blindfolded}
        </Typography>
      </StyledPartHeader>
      <Card>{BLIND_PUZZLES.map(showRow)}</Card>
    </>
  );
};

export default PractiseList;
