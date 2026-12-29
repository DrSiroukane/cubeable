import { useSyncExternalStore } from "react";
import {
  Button,
  Card,
  CardContent,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import CubeSizePicker from "../../ui/CubeSizePicker";
import { lessons as lessonTexts, timer } from "../../localization/words";
import { WIDE } from "../../ui/wide";
import { getProgress, subscribeToProgress } from "../../lessons/progress";
import { TRAINER_SIZES } from "../trainer/trainerCases";
import { getAdvice } from "./advice";
import { ONE_HANDED, getCubeOf } from "./timerCategories";
import { TIMER_SIZES } from "./timerScramble";
import {
  chooseTimerSize,
  getSeriesSolves,
  getTimerSize,
  getTimerSolves,
  subscribeToTimer,
} from "./timerSolves";
import { formatResult, getBest } from "./timerStats";

const Advice = ({ category, solves, onTrain, onOpenStep }) => {
  const { doneSteps } = useSyncExternalStore(subscribeToProgress, getProgress);
  const advice = getAdvice(solves, doneSteps, category);
  if (!advice) return null;
  const { id, average, step } = advice;
  const cubeSize = getCubeOf(category);
  const hasTrainer = TRAINER_SIZES.includes(cubeSize);
  return (
    <Stack
      spacing={1}
      sx={{
        mt: 2,
        p: 1.5,
        borderRadius: "var(--radius-md)",
        backgroundColor: "var(--surface-subtle)",
        border: "1px solid var(--border)",
      }}
    >
      <Typography component="h3" variant="subtitle2">
        {timer.advice.title}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {Number.isFinite(average) &&
          `${timer.advice.average(formatResult(average))} `}
        {timer.advice[step || !hasTrainer ? id : "allDone"]}
      </Typography>
      {(step || hasTrainer) && (
        <Button
          fullWidth
          variant="outlined"
          sx={{ minHeight: 44 }}
          onClick={() => (step ? onOpenStep(step) : onTrain(cubeSize))}
        >
          {step
            ? timer.advice.next(lessonTexts[step.lesson.id].title)
            : timer.advice.train}
        </Button>
      )}
    </Stack>
  );
};

// With one hand is a competition of its own, with its own averages.
const HandPicker = ({ category, onChange }) => (
  <ToggleButtonGroup
    exclusive
    fullWidth
    size="small"
    color="primary"
    value={category}
    aria-label={timer.hands.choice}
    sx={{ mb: 1.5 }}
    onChange={(_event, value) => value && onChange(value)}
  >
    {[getCubeOf(ONE_HANDED), ONE_HANDED].map((value) => (
      <ToggleButton
        key={value}
        value={value}
        sx={{ minHeight: 44, textTransform: "none" }}
      >
        {value === ONE_HANDED ? timer.hands.one : timer.hands.both}
      </ToggleButton>
    ))}
  </ToggleButtonGroup>
);

const TimerCard = ({ onStart, onOpenTimes, onTrain, onOpenStep }) => {
  const category = useSyncExternalStore(subscribeToTimer, getTimerSize);
  const cubeSize = getCubeOf(category);
  const solves = useSyncExternalStore(subscribeToTimer, getTimerSolves);
  const series = useSyncExternalStore(subscribeToTimer, getSeriesSolves);

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" component="h2" sx={{ mb: 0.5 }}>
          {timer.title}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 1.5, [WIDE]: { minHeight: "2.85em" } }}
        >
          {timer.intro}
        </Typography>
        <CubeSizePicker
          sizes={TIMER_SIZES}
          value={cubeSize}
          onChange={chooseTimerSize}
        />
        {cubeSize === getCubeOf(ONE_HANDED) && (
          <HandPicker category={category} onChange={chooseTimerSize} />
        )}
        {solves.length > 0 && (
          <Stack
            direction="row"
            sx={{
              mb: 1.5,
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Typography>
              {timer.summary(series.length, formatResult(getBest(series)))}
            </Typography>
            <Button sx={{ minHeight: 44 }} onClick={onOpenTimes}>
              {timer.times.title}
            </Button>
          </Stack>
        )}
        <Button
          fullWidth
          size="large"
          variant="contained"
          sx={{ minHeight: 48 }}
          onClick={onStart}
        >
          {timer.start}
        </Button>
        <Advice
          category={category}
          solves={solves}
          onTrain={onTrain}
          onOpenStep={onOpenStep}
        />
      </CardContent>
    </Card>
  );
};

export default TimerCard;
