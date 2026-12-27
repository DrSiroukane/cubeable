import { useSyncExternalStore } from "react";
import {
  Button,
  Card,
  CardContent,
  LinearProgress,
  Typography,
} from "@mui/material";
import CoachSwitch from "../coach/CoachSwitch";
import { getCoaching, subscribeToCoaching } from "../coach/coaching";
import license from "../../../LICENSE.md?raw";
import Version from "../../Version";
import { app, ui } from "../../localization/words";
import {
  BLIND_PUZZLES,
  LESSONS,
  NORMAL_PUZZLES,
  PUZZLE_LEVELS,
  countDoneSteps,
  getPuzzle,
  isExtra,
} from "../../lessons/lessons";
import {
  clearProgress,
  getProgress,
  subscribeToProgress,
} from "../../lessons/progress";
import DriveCard from "../backup/DriveCard";
import FeedbackCard from "../feedback/FeedbackCard";
import { clearReviews } from "../trainer/reviews";
import { clearTrainerResults } from "../trainer/trainerResults";
import { clearSolves } from "../timer/timerSolves";
import BackupCard from "../backup/BackupCard";
import InstallCard from "./InstallCard";
import OfflineCard from "./OfflineCard";
import PuzzleRow from "./PuzzleRow";
import {
  StyledCardColumn,
  StyledCards,
  StyledLevels,
  StyledLicense,
} from "../../ui/Home.styles";
import { hasProgress, subscribeToAll } from "../backup/backup";
import { clearPracticeDays } from "../../storage/practiceDays";

const describeLessons = (lessons, doneSteps) => {
  const numSteps = lessons.flatMap(({ steps }) => steps).length;
  const numDone = countDoneSteps(lessons, doneSteps);
  return {
    details: app.stepsDone(numDone, numSteps),
    part: numDone / numSteps,
  };
};

const LevelProgress = ({ level, doneSteps }) => {
  const title = ui.levels[level];
  const { details, part } = describeLessons(
    LESSONS.filter((lesson) => lesson.level === level),
    doneSteps
  );
  return (
    <li>
      <Typography>{title}</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
        {details}
      </Typography>
      <LinearProgress
        variant="determinate"
        value={100 * part}
        aria-label={title}
      />
    </li>
  );
};

// A puzzle, which opens to show its levels.
const PuzzleProgress = ({ puzzle, doneSteps }) => (
  <PuzzleRow
    puzzle={puzzle}
    // The same as on the Learn tab.
    {...describeLessons(
      LESSONS.filter(
        (lesson) => getPuzzle(lesson) === puzzle && !isExtra(lesson)
      ),
      doneSteps
    )}
  >
    <StyledLevels>
      {PUZZLE_LEVELS[puzzle].map((level) => (
        <LevelProgress key={level} level={level} doneSteps={doneSteps} />
      ))}
    </StyledLevels>
  </PuzzleRow>
);

const confirmAndClearProgress = () => {
  if (!window.confirm(ui.confirmClear)) return;
  clearProgress();
  clearPracticeDays();
  clearTrainerResults();
  clearReviews();
  clearSolves();
};

const MeTab = ({ onSelectTab }) => {
  const { isCoach } = useSyncExternalStore(subscribeToCoaching, getCoaching);
  const { lastStep, doneSteps } = useSyncExternalStore(
    subscribeToProgress,
    getProgress
  );
  const isEmpty = !useSyncExternalStore(subscribeToAll, hasProgress);

  return (
    <StyledCards data-kind="tools">
      {isCoach ? (
        <CoachSwitch isCoach onSwitch={onSelectTab} />
      ) : (
        <Card>
          <CardContent sx={{ pb: 1 }}>
            <Typography variant="h6" component="h2">
              {app.yourProgress}
            </Typography>
          </CardContent>
          {NORMAL_PUZZLES.map((puzzle) => (
            <PuzzleProgress key={puzzle} {...{ puzzle, doneSteps }} />
          ))}
          <Typography variant="subtitle1" component="h3" sx={{ p: 2, pb: 1 }}>
            {app.blindfolded}
          </Typography>
          {BLIND_PUZZLES.map((puzzle) => (
            <PuzzleProgress key={puzzle} {...{ puzzle, doneSteps }} />
          ))}
          <CardContent>
            <Button
              color="error"
              sx={{ minHeight: 44 }}
              // The app also remembers a step that was opened, but not done.
              disabled={isEmpty && !lastStep}
              onClick={confirmAndClearProgress}
            >
              {ui.clearProgress}
            </Button>
          </CardContent>
        </Card>
      )}
      <StyledCardColumn>
        {!isCoach && (
          <>
            <DriveCard isEmpty={isEmpty} />
            <BackupCard isEmpty={isEmpty} />
          </>
        )}
        <OfflineCard />
        <InstallCard hasProgress={!isEmpty} />
        <FeedbackCard step={lastStep} />
        {!isCoach && <CoachSwitch onSwitch={onSelectTab} />}
        <Card>
          <CardContent>
            <Typography variant="h6" component="h2">
              {app.about}
            </Typography>
            <Typography>{app.name}</Typography>
            <Typography variant="body2">{app.madeBy}</Typography>
            <Typography variant="body2" color="text.secondary">
              {app.credits}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ my: 1 }}>
              {app.trademark}
            </Typography>
            <Version />
            <StyledLicense>
              <summary>{app.license}</summary>
              {/* Its lines are made for a wide page, so only its paragraphs stay. The
                  ones with a # are headings. */}
              <div dir="ltr" lang="en">
                {license
                  .trim()
                  .split(/(?:\r?\n){2,}/)
                  .map((text) =>
                    text.startsWith("#") ? (
                      <h3 key={text}>{text.replace(/^#+ /, "")}</h3>
                    ) : (
                      <p key={text}>{text}</p>
                    )
                  )}
              </div>
            </StyledLicense>
          </CardContent>
        </Card>
      </StyledCardColumn>
    </StyledCards>
  );
};

export default MeTab;
