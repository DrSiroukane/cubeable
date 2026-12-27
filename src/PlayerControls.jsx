import {
  Pause as PauseIcon,
  PlayArrow as PlayArrowIcon,
  Replay as ReplayIcon,
  SkipNext as SkipNextIcon,
  SkipPrevious as SkipPreviousIcon,
} from "@mui/icons-material";
import { Button, IconButton } from "@mui/material";
import { useThreeAppActions } from "./context";
import { findFinishedStage } from "./lessons/pauses";
import { ui } from "./lessons/words";
import { SPEEDS, saveWatchingSpeed } from "./watching";

const getSpeedIndex = (animationSpeed) =>
  SPEEDS.findLastIndex(({ value }) => value >= animationSpeed);

// Goes from slow to fast, and then starts again.
const SpeedButton = ({ animationSpeed, onChange }) => {
  const index = getSpeedIndex(animationSpeed);
  const label = ui.speeds[(SPEEDS[index] ?? SPEEDS[0]).id];
  return (
    <Button
      color="inherit"
      size="small"
      aria-label={ui.speed(label)}
      title={ui.speed(label)}
      sx={{ width: "4.5rem" }}
      onClick={() => onChange(SPEEDS[(index + 1) % SPEEDS.length].value)}
    >
      {label}
    </Button>
  );
};

// Hard to miss as long as nothing has been played, and when it waits after a stage.
const START_STYLE = {
  color: "primary.contrastText",
  bgcolor: "primary.main",
  "&:hover": { bgcolor: "primary.dark" },
};

// isDemo: the moves are played by something else, until the user takes over.
const PlayerControls = ({
  playerState,
  animationSpeed,
  onRestart,
  isYourTurn = false,
  isDemo = false,
  onUse,
  children,
}) => {
  const threeAppActions = useThreeAppActions();
  const { isPlaying, canStepBack, canStepForward } = playerState;
  const isRunning = isPlaying || isDemo;
  const isAtStart = !isRunning && !canStepBack && canStepForward;
  const isAfterStage = !isRunning && Boolean(findFinishedStage(playerState));

  return (
    <>
      <div dir="ltr" onClickCapture={onUse}>
        <IconButton
          aria-label={ui.restart}
          disabled={!canStepBack}
          onClick={onRestart ?? (() => threeAppActions.seek(0))}
        >
          <ReplayIcon />
        </IconButton>
        <IconButton
          aria-label={ui.previousMove}
          disabled={!canStepBack}
          onClick={threeAppActions.stepBack}
        >
          <SkipPreviousIcon />
        </IconButton>
        {!isYourTurn && (
          <IconButton
            aria-label={isRunning ? ui.pause : ui.play}
            disabled={!isRunning && !canStepForward}
            sx={isAtStart || isAfterStage ? START_STYLE : undefined}
            onClick={isRunning ? threeAppActions.pause : threeAppActions.play}
          >
            {isRunning ? <PauseIcon /> : <PlayArrowIcon />}
          </IconButton>
        )}
        <IconButton
          aria-label={ui.nextMove}
          disabled={!canStepForward}
          onClick={threeAppActions.stepForward}
        >
          <SkipNextIcon />
        </IconButton>
        {children}
      </div>
      {!isYourTurn && (
        <SpeedButton
          animationSpeed={animationSpeed}
          onChange={(speed) => {
            saveWatchingSpeed(speed);
            threeAppActions.setAnimationSpeed(speed);
          }}
        />
      )}
    </>
  );
};

export default PlayerControls;
