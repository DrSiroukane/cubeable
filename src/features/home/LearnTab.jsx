import { useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import {
  Description as SheetIcon,
  ExpandMore as ExpandMoreIcon,
} from "@mui/icons-material";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Button,
  Card,
  CardContent,
  LinearProgress,
  Typography,
} from "@mui/material";
import { prefersLessMotion } from "../../ui/lessMotion";
import { startCoaching } from "../coach/coaching";
import {
  app,
  coach,
  lessons as lessonTexts,
  sheet,
  ui,
} from "../../localization/words";
import {
  BLIND_PUZZLES,
  LESSONS,
  NORMAL_PUZZLES,
  PUZZLE_LEVELS,
  STEPS,
  countDoneSteps,
  countExercisesLeft,
  findNextLesson,
  getNextStep,
  getPuzzle,
  isExtra,
  isLessonDone,
} from "../../lessons/lessons";
import { getLessonName, getLevelName } from "../../lessons/realNames";
import { getProgress, subscribeToProgress } from "../../lessons/progress";
import { getTopic, getTopicName, showAddress } from "../../lessons/topics";
import UsedBefore from "../backup/UsedBefore";
import { chooseOwnSize } from "../own/ownCube";
import FeedbackButton from "../feedback/FeedbackButton";
import { SHEET_PUZZLES } from "../sheet/sheets";
import ReviewCard from "../trainer/ReviewCard";
import { useIsDesktop, useIsWide } from "../../ui/wide";
import {
  StyledCardButtons,
  StyledCardColumn,
  StyledCards,
  StyledContinue,
  StyledCurrentLesson,
  StyledFirstChoices,
  StyledPartHeader,
  StyledPuzzleHeader,
  StyledPuzzles,
} from "../../ui/Home.styles";
import { hasProgress, subscribeToAll } from "../backup/backup";
import LessonPath from "./LessonPath";
import LevelList from "./LevelList";
import LastDays from "./LastDays";
import PuzzleIcon from "../../ui/PuzzleIcon";
import { getPuzzleName } from "../../ui/puzzleName";
import RealName from "../../ui/RealName";
import ShowAllButton from "./ShowAllButton";

const FIRST_FASTER_STEP = STEPS.find(({ lesson }) => lesson.level === 2);

const isBlind = (puzzle) => BLIND_PUZZLES.includes(puzzle);

const getFirstWords = (puzzle) => {
  const { title, text, mixed, blind, textOfOther, mixedOther } = app.firstVisit;
  if (puzzle === 3) return { title, text, mixed };
  return {
    title: isBlind(puzzle) ? blind : ui.levels[PUZZLE_LEVELS[puzzle][0]],
    text: textOfOther,
    mixed: mixedOther,
  };
};

// For somebody who has never been here: what this is, and where to go.
// puzzle: the one that a link was about, or the 3x3.
const FirstCard = ({ puzzle, onOpenStep, onOpenOwnCube, onTeach }) => {
  const { title, text, mixed } = getFirstWords(puzzle);
  const firstStep = STEPS.find(({ lesson }) => getPuzzle(lesson) === puzzle);
  return (
    <Card data-hero="true">
      <StyledContinue>
        <PuzzleIcon puzzle={puzzle} />
        <CardContent>
          <Typography variant="overline">{app.name}</Typography>
          <Typography variant="h5" component="h2" sx={{ fontWeight: 700 }}>
            {title}
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 1, mb: 2 }}>
            {text}
          </Typography>
          <Button
            fullWidth
            size="large"
            variant="contained"
            sx={{ minHeight: 48 }}
            onClick={() => onOpenStep(firstStep)}
          >
            {app.start}
          </Button>
          <StyledFirstChoices>
            {!isBlind(puzzle) && (
              <Button onClick={onOpenOwnCube}>{mixed}</Button>
            )}
            {puzzle === 3 && (
              <Button onClick={() => onOpenStep(FIRST_FASTER_STEP)}>
                {app.firstVisit.known}
              </Button>
            )}
            <Button onClick={onTeach}>{coach.iTeach}</Button>
          </StyledFirstChoices>
        </CardContent>
      </StyledContinue>
    </Card>
  );
};

// title: why it is this step.
const ContinueCard = ({ step, title, hasStarted, onOpenStep }) => {
  const { lesson, id, number } = step;
  const text = lessonTexts[lesson.id];
  return (
    <Card data-hero="true">
      <StyledContinue>
        <PuzzleIcon puzzle={getPuzzle(lesson)} />
        <CardContent>
          <Typography variant="overline">{title}</Typography>
          <Typography variant="h6" component="h2">
            {text.steps[id].title}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
            {text.title} · {ui.step(number, lesson.steps.length)}
          </Typography>
          <Button
            fullWidth
            size="large"
            variant="contained"
            sx={{ minHeight: 48 }}
            onClick={() => onOpenStep(step)}
          >
            {hasStarted ? app.continue : app.start}
          </Button>
          {hasStarted && (
            <FeedbackButton fullWidth step={step.key} sx={{ minHeight: 44 }}>
              {app.feedback.inStep}
            </FeedbackButton>
          )}
          <LastDays />
        </CardContent>
      </StyledContinue>
    </Card>
  );
};

const isSolvedAlone = ({ id, steps }) =>
  steps.some((step) => getProgress().aloneSteps.includes(`${id}/${step.id}`));

// Says what is left, as a step that is only read gets a tick by itself.
const describeLesson = (lesson, doneSteps) => {
  const numLeft = countExercisesLeft(lesson, doneSteps);
  return [
    app.stepsDone(countDoneSteps([lesson], doneSteps), lesson.steps.length),
    ...(numLeft > 0 ? [app.exercisesLeft(numLeft)] : []),
  ].join(" · ");
};

const LevelTitle = ({ level, children }) => (
  <div>
    <Typography>{ui.levels[level]}</Typography>
    <RealName>{getLevelName(level)}</RealName>
    {children}
  </div>
);

// lessons: all of the level. shown: those of them that are on the path.
const Path = ({
  lessons,
  shown = lessons,
  nextLesson,
  doneSteps,
  onOpenStep,
}) => (
  <LessonPath
    lessons={shown.map((lesson) => ({
      id: lesson.id,
      number: lessons.indexOf(lesson) + 1,
      title: lessonTexts[lesson.id].title,
      realName: getLessonName(lesson.id),
      details: describeLesson(lesson, doneSteps),
      isDone: isLessonDone(lesson, doneSteps),
      isAlone: isSolvedAlone(lesson),
      isNext: lesson === nextLesson,
      part: countDoneSteps([lesson], doneSteps) / lesson.steps.length,
    }))}
    onSelect={(id) =>
      onOpenStep(
        getNextStep(
          lessons.find((lesson) => lesson.id === id),
          doneSteps
        )
      )
    }
  />
);

const countDoneLessons = (lessons, doneSteps) =>
  lessons.filter((lesson) => isLessonDone(lesson, doneSteps)).length;

const Level = ({ level, isOpen, ...props }) => {
  const { lessons, doneSteps } = props;
  const numDone = countDoneLessons(lessons, doneSteps);
  return (
    <Accordion defaultExpanded={isOpen} disableGutters elevation={0}>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <LevelTitle level={level}>
          <Typography variant="body2" color="text.secondary">
            {app.lessonsDone(numDone, lessons.length)}
          </Typography>
        </LevelTitle>
      </AccordionSummary>
      <AccordionDetails sx={{ p: 0 }}>
        <Path {...props} />
      </AccordionDetails>
    </Accordion>
  );
};

// Puzzles that need what another one teaches. They are not locked, as some people know
// it already.
const LEVELS_BEFORE = {
  blind3: PUZZLE_LEVELS.blind2,
  // Up to M2.
  blind4: [15, 16, 17, 18],
  blind5: PUZZLE_LEVELS.blind4,
};

const areLevelsDone = (levels, doneSteps) =>
  LESSONS.filter(({ level }) => levels.includes(level)).every((lesson) =>
    isLessonDone(lesson, doneSteps)
  );

// Shows only the lesson to go on with, until the user wants to see all of them.
const PuzzleCard = ({
  puzzle,
  lastLesson,
  nextLesson,
  doneSteps,
  isOpen,
  onToggle,
  onOpenStep,
  onOpenSheet,
}) => {
  const cardRef = useRef(null);
  const isWide = useIsWide();
  const isDesktop = useIsDesktop();
  const levelsBefore = LEVELS_BEFORE[puzzle];
  const lessons = LESSONS.filter(({ level }) =>
    PUZZLE_LEVELS[puzzle].includes(level)
  );
  const needed = lessons.filter((lesson) => !isExtra(lesson));
  const percentage = Math.round(
    (100 * countDoneSteps(needed, doneSteps)) /
      needed.flatMap(({ steps }) => steps).length
  );
  // Of another puzzle than the last lesson, it is the first one that is not done.
  const current = lessons.includes(lastLesson)
    ? nextLesson
    : findNextLesson(lessons[0], doneSteps);
  const getPathOf = (level) => ({
    lessons: lessons.filter((lesson) => lesson.level === level),
    nextLesson,
    doneSteps,
    onOpenStep,
  });
  // On a wide screen, an open card goes to another place.
  const toggle = () => {
    flushSync(onToggle);
    if (!isWide) return;
    cardRef.current.scrollIntoView?.({
      block: isOpen ? "nearest" : "start",
      behavior: prefersLessMotion() ? "auto" : "smooth",
    });
  };
  return (
    <Card
      ref={cardRef}
      data-wide={isOpen}
      data-puzzle-card="true"
      sx={{ scrollMargin: "1.5rem" }}
    >
      <StyledPuzzleHeader data-header="true">
        <PuzzleIcon puzzle={puzzle} />
        <div>
          <Typography variant="h6" component={isBlind(puzzle) ? "h3" : "h2"}>
            {getPuzzleName(puzzle)}
          </Typography>
          {levelsBefore && !areLevelsDone(levelsBefore, doneSteps) && (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 0.25 }}
            >
              {app.puzzleBefore[puzzle]}
            </Typography>
          )}
          <LinearProgress
            variant="determinate"
            value={percentage}
            aria-label={getPuzzleName(puzzle)}
          />
        </div>
        <Typography
          variant="body2"
          data-percent="true"
          sx={{
            fontWeight: 700,
            fontVariantNumeric: "tabular-nums",
            color: percentage === 100 ? "success.main" : "text.secondary",
          }}
        >
          {percentage}%
        </Typography>
      </StyledPuzzleHeader>
      {!isOpen && current && (
        <StyledCurrentLesson data-lesson="true">
          <LevelTitle level={current.level} />
          <Path {...getPathOf(current.level)} shown={[current]} />
        </StyledCurrentLesson>
      )}
      {isOpen && isDesktop && (
        <LevelList
          levels={PUZZLE_LEVELS[puzzle].map((level) => {
            const ofLevel = getPathOf(level).lessons;
            return {
              level,
              realName: getLevelName(level),
              details: app.lessonsDone(
                countDoneLessons(ofLevel, doneSteps),
                ofLevel.length
              ),
            };
          })}
          firstLevel={current?.level}
        >
          {(level) => <Path {...getPathOf(level)} />}
        </LevelList>
      )}
      {isOpen &&
        !isDesktop &&
        PUZZLE_LEVELS[puzzle].map((level) => (
          <Level
            key={level}
            level={level}
            isOpen={level === current?.level}
            {...getPathOf(level)}
          />
        ))}
      <StyledCardButtons data-actions="true">
        <ShowAllButton
          label={app.showAllLessons(lessons.length)}
          isOpen={isOpen}
          onToggle={toggle}
        />
        {SHEET_PUZZLES.includes(puzzle) && (
          <Button
            fullWidth
            startIcon={<SheetIcon />}
            sx={{ minHeight: 48 }}
            onClick={onOpenSheet}
          >
            {sheet.open}
          </Button>
        )}
      </StyledCardButtons>
    </Card>
  );
};

const LearnTab = ({ onOpenScreen, onOpenStep, onSelectTab }) => {
  const { lastStep, doneSteps } = useSyncExternalStore(
    subscribeToProgress,
    getProgress
  );
  const lastLesson =
    STEPS.find(({ key }) => key === lastStep)?.lesson ?? STEPS[0].lesson;
  const nextLesson = findNextLesson(lastLesson, doneSteps);
  // Also nothing from the timer or the trainer.
  const isEmpty = !useSyncExternalStore(subscribeToAll, hasProgress);
  const isFirstVisit = isEmpty && !lastStep;

  // Of the page that somebody came to, such as /pyraminx/.
  const [linked] = useState(() =>
    window.history.state?.isOpenCard ? undefined : getTopic()?.puzzle
  );
  // The address also follows the card that was opened last, without all that is made for
  // somebody who comes with a link.
  const [openPuzzles, setOpenPuzzles] = useState(() => {
    const puzzle = getTopic()?.puzzle;
    return puzzle ? [puzzle] : [];
  });
  const showCardInAddress = (puzzle) => {
    if (!openPuzzles.includes(puzzle)) {
      const state = { ...window.history.state, isOpenCard: true };
      showAddress(getTopicName(puzzle), "", state);
    } else if (getTopic()?.puzzle === puzzle) showAddress();
  };
  const isWide = useIsWide();
  // On a wide screen, only one card of a section is open, and it comes first.
  const toggle = (puzzle, section) => {
    showCardInAddress(puzzle);
    setOpenPuzzles(
      openPuzzles.includes(puzzle)
        ? openPuzzles.filter((other) => other !== puzzle)
        : [
            ...openPuzzles.filter(
              (other) => !isWide || !section.includes(other)
            ),
            puzzle,
          ]
    );
  };
  const sortCards = (section) => {
    const isFirst = (puzzle) =>
      isWide ? openPuzzles.includes(puzzle) : puzzle === linked;
    return [
      ...section.filter(isFirst),
      ...section.filter((puzzle) => !isFirst(puzzle)),
    ];
  };

  // A link about a puzzle comes before the last lesson.
  const getStepToGoOn = () => {
    const step = STEPS.find(({ key }) => key === lastStep);
    if (!linked || (step && getPuzzle(step.lesson) === linked)) {
      return {
        step: step ?? STEPS[0],
        title: step ? app.whereYouStopped : app.startHere,
        hasStarted: Boolean(step),
      };
    }
    const lessons = LESSONS.filter((lesson) => getPuzzle(lesson) === linked);
    const lesson = findNextLesson(lessons[0], doneSteps) ?? lessons[0];
    return {
      step: getNextStep(lesson, doneSteps),
      title: getPuzzleName(linked),
      hasStarted: countDoneSteps(lessons, doneSteps) > 0,
    };
  };

  const showCard = (puzzle, _, section) => (
    <PuzzleCard
      key={puzzle}
      puzzle={puzzle}
      lastLesson={lastLesson}
      nextLesson={nextLesson}
      doneSteps={doneSteps}
      isOpen={openPuzzles.includes(puzzle)}
      onToggle={() => toggle(puzzle, section)}
      onOpenStep={onOpenStep}
      onOpenSheet={() => onOpenScreen(`sheet${puzzle}`)}
    />
  );

  const normalCards = (
    <StyledPuzzles>{sortCards(NORMAL_PUZZLES).map(showCard)}</StyledPuzzles>
  );

  return (
    <>
      <StyledCards data-kind="start">
        {isFirstVisit ? (
          <FirstCard
            puzzle={linked ?? 3}
            onOpenStep={onOpenStep}
            onOpenOwnCube={() => {
              if (linked) chooseOwnSize(linked);
              onOpenScreen("own");
            }}
            onTeach={() => {
              startCoaching();
              onSelectTab("teach");
            }}
          />
        ) : (
          <ContinueCard {...getStepToGoOn()} onOpenStep={onOpenStep} />
        )}
        <StyledCardColumn>
          <UsedBefore />
          <ReviewCard onStart={() => onOpenScreen("review")} />
        </StyledCardColumn>
      </StyledCards>
      {!isBlind(linked) && normalCards}
      <StyledPartHeader>
        <Typography variant="h6" component="h2">
          {app.blindfolded}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {app.blindfoldedFor}
        </Typography>
      </StyledPartHeader>
      <StyledPuzzles>{sortCards(BLIND_PUZZLES).map(showCard)}</StyledPuzzles>
      {isBlind(linked) && normalCards}
    </>
  );
};

export default LearnTab;
