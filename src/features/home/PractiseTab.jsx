import { useSyncExternalStore } from "react";
import { Card, Typography } from "@mui/material";
import { app, ui } from "../../localization/words";
import { EXERCISES, STEPS, getPuzzle } from "../../lessons/lessons";
import { getProgress, subscribeToProgress } from "../../lessons/progress";
import TimerCard from "../timer/TimerCard";
import PairCard from "../trainer/PairCard";
import SetupCard from "../trainer/SetupCard";
import TrainerCard from "../trainer/TrainerCard";
import { chooseCubeSize } from "../trainer/trainerResults";
import { StyledCards } from "../../ui/Home.styles";
import PractiseList, { ExerciseList } from "./PractiseList";

// The first exercise that is not solved yet, from the level of the last lesson on.
const findNextExercise = (lastLevel, doneSteps) => {
  const start = EXERCISES.findIndex(({ lesson }) => lesson.level === lastLevel);
  const index = Math.max(0, start);
  return [...EXERCISES.slice(index), ...EXERCISES.slice(0, index)].find(
    ({ key }) => !doneSteps.includes(key)
  );
};

// Before a lesson about them, nobody would know what a card with pairs is about.
const PAIR_CARDS = [
  { letterKind: "corners", screen: "pairs", lessons: "blindPair" },
  { letterKind: "m2", screen: "edgePairs", lessons: "blindEdgePair" },
];

// The lessons about a 3x3 that explain the setup moves.
const SETUP_LESSONS = ["blindEdges/", "blindBigCorners/", "blindTCorners/"];

// Every exercise of the lessons, to go straight to one of them.
const PractiseTab = ({ onOpenScreen, onOpenStep }) => {
  const { lastStep, doneSteps } = useSyncExternalStore(
    subscribeToProgress,
    getProgress
  );
  const lastLevel = STEPS.find(({ key }) => key === lastStep)?.lesson.level;
  const next = findNextExercise(lastLevel, doneSteps);

  return (
    <>
      <StyledCards data-kind="tools">
        <TrainerCard onStart={() => onOpenScreen("trainer")} />
        {SETUP_LESSONS.some((lesson) =>
          doneSteps.some((key) => key.startsWith(lesson))
        ) && <SetupCard onStart={() => onOpenScreen("setups")} />}
        {PAIR_CARDS.filter(({ lessons }) =>
          doneSteps.some((key) => key.startsWith(lessons))
        ).map(({ letterKind, screen }) => (
          <PairCard
            key={letterKind}
            letterKind={letterKind}
            onStart={() => onOpenScreen(screen)}
          />
        ))}
        <TimerCard
          onStart={() => onOpenScreen("timer")}
          onOpenTimes={() => onOpenScreen("times")}
          onTrain={(cubeSize) => {
            chooseCubeSize(cubeSize);
            onOpenScreen("trainer");
          }}
          onOpenStep={onOpenStep}
        />
      </StyledCards>
      <Typography color="text.secondary">{app.practiseIntro}</Typography>
      {next && (
        <Card>
          <Typography sx={{ p: 2, pb: 0.5 }}>
            {ui.levels[next.lesson.level]}
          </Typography>
          <ExerciseList
            steps={[next]}
            doneSteps={doneSteps}
            onOpenStep={onOpenStep}
          />
        </Card>
      )}
      <PractiseList
        firstPuzzle={next && getPuzzle(next.lesson)}
        doneSteps={doneSteps}
        onOpenStep={onOpenStep}
      />
    </>
  );
};

export default PractiseTab;
