import { useEffect, useState } from "react";
import { Button, Typography } from "@mui/material";
import CaseFigure from "../../cube/CaseFigure";
import { FocusButton } from "../../cube/FocusButton";
import { StyledLessonText } from "../../ui/LessonPanel.styles";
import LessonText from "../../ui/LessonText";
import MemoryRow from "../../cube/MemoryRow";
import MoveList from "../../cube/MoveList";
import PlayerControls from "../../cube/PlayerControls";
import PracticeStatus from "../../cube/PracticeStatus";
import {
  StyledButtonRows,
  StyledControls,
  StyledPanel,
  StyledRow,
  StyledWords,
} from "../../ui/Screen.styles";
import SolutionGuide from "../../cube/SolutionGuide";
import TopBar from "../../ui/TopBar";
import TurnButtons from "../../cube/TurnButtons";
import TurnKeysButton from "../../cube/TurnKeysButton";
import { PracticeTurnMode } from "../../cube/TurnMode";
import { BLIND_EDGE_LAYERS } from "../../cube/layers";
import LetterMap from "../blind/LetterMap";
import { useThreeAppActions } from "../../context";
import { markPracticeDay } from "../../storage/practiceDays";
import { hasEdges } from "../../solvers/blindLetters";
import {
  lessons as lessonTexts,
  review,
  trainer,
  ui,
} from "../../localization/words";
import {
  getHandLayers,
  getLayersOfStage,
  isGoalReached,
  needsMiddle,
} from "../../lessons/lessons";
import { countQuarterTurns } from "../../solvers/solverTools";
import { getStage, makeStickerFilter } from "../../solvers/stages";
import { usePieceFocus } from "../../cube/usePieceFocus";
import Square1Figure from "../../puzzles/square1/Square1Figure";
import { SQUARE1, joinMoves } from "../../puzzles/square1/square1Moves";
import { usePracticeKeys } from "../../cube/useTurnKeys";
import { useFrontLabel } from "../../cube/useFrontLabel";
import { usePauses } from "../../cube/usePauses";
import { usePlayer } from "../../cube/usePlayer";
import { getWatchingSpeed } from "../../cube/watching";
import ReviewDone from "./ReviewDone";
import SetupSteps from "./SetupSteps";
import { getSwapSpot } from "./setupProgress";
import { getBasicName } from "./basicCases";
import { saveForgotten, saveReviewed } from "./reviews";
import { createStopwatch, formatTime } from "../../cube/stopwatch";
import { MAX_LEVEL } from "./trainerCases";
import {
  getTrainerState,
  saveCleanSolve,
  saveNeededHelp,
} from "./trainerResults";
import { useReviews } from "./useReviews";
import { isOwnShape, makeView } from "./useTrainerView";

// Turning the top and the cube first can always be done in other ways.
const EXTRA_TURNS = 4;

// While the clock is running.
const FAST = 150;

const getTitle = (source) =>
  ({
    chosen: trainer.title,
    review: review.title,
    setups: trainer.setups.shortTitle,
  })[source] ?? trainer.pairs.titles[source];

const getTexts = ({ id, stageId, letters, letterKind, isSetup, step }) => {
  if (step) {
    const { title, text } = lessonTexts[step.lesson.id].steps[step.id];
    // One of two is asked for by its name.
    return step.cases.length > 1
      ? { name: ui.algorithms[getBasicName(id)] }
      : { name: title, task: text[0] };
  }
  if (isSetup) {
    const name = trainer.setups.name(letters);
    const task = trainer.setups.task(letters, getSwapSpot(letterKind));
    return { name, goal: name, task };
  }
  if (letters) {
    return {
      name: trainer.pairs.name(...letters),
      goal: trainer.pairs.goals[letterKind],
    };
  }
  return { name: trainer.cases[id], goal: trainer.goals[stageId] };
};

// Remembers how it went, and says so.
const saveSolve = ({ trainerCase, cube, hadHelp }, notations, time) => {
  markPracticeDay();
  if (hadHelp) return { message: trainer.solvedAfterHelp };
  // A layer of a Square-1 often turns in several steps.
  const moves =
    trainerCase.cubeSize === SQUARE1 ? joinMoves(notations) : notations;
  const count = countQuarterTurns(moves.join(" "));
  const needed = countQuarterTurns(cube.solution);
  if (count > needed + EXTRA_TURNS) {
    return { time, message: trainer.tooManyMoves(count, needed) };
  }
  const { isBest } = saveCleanSolve(trainerCase.id, time);
  saveReviewed(trainerCase.id);
  const isRecord = isBest && !trainerCase.step;
  return { time, message: isRecord ? trainer.newBest : null };
};

const CasePanel = ({ view, setView, source, onBack }) => {
  const threeAppActions = useThreeAppActions();
  const { settings, playerState } = usePlayer();
  const keys = usePracticeKeys();
  const { due } = useReviews();
  const [clock, setClock] = useState({ time: 0 });
  const [result, setResult] = useState(null);
  const { trainerCase, isShowingMoves, hadHelp } = view;
  const { id, stageId, cubeSize, letterKind, isSetup, step } = trainerCase;
  const isBig = cubeSize > 3;
  // The corners never need the middle layer.
  const hasMiddle = letterKind
    ? hasEdges(letterKind)
    : needsMiddle({ id: stageId });
  const findLayers = () => {
    if (isBig) return getLayersOfStage(stageId);
    if (isSetup && hasMiddle) return BLIND_EDGE_LAYERS;
    return getHandLayers({ id: stageId });
  };
  const isReview = source === "review";
  const texts = getTexts(trainerCase);
  // Letters only fit when the cube is held in one way. And on a pyramid or a Skewb, two
  // sides look like the front.
  useFrontLabel(Boolean(letterKind) || isOwnShape(cubeSize));

  useEffect(() => {
    const { cube } = view;
    threeAppActions.setAnimationSpeed(
      isShowingMoves ? getWatchingSpeed() : FAST
    );
    threeAppActions.showCase({
      id: view,
      cubeSize,
      setup: cube.setup,
      moves: isShowingMoves ? cube.solution : "",
      parts: isShowingMoves ? cube.parts : [],
      isStickerShown: makeStickerFilter(step?.shown ?? getStage(stageId).shown),
      canSwipe: !isShowingMoves,
    });
    if (isShowingMoves) return;

    const stopwatch = createStopwatch();
    let numMoves = 0;
    let lastTurnTime = 0;
    let isDone = false;

    const onPlayerChanged = (state) => {
      if (isDone || state.shownCase !== view) return;
      // The time ends with the last turn, not with its animation.
      if (state.total !== numMoves) {
        numMoves = state.total;
        lastTurnTime = stopwatch.getTime();
      }
      if (state.total === 0 || state.direction !== 0) return;
      if (!isGoalReached(stageId, state.cube)) return;
      isDone = true;
      const notations = state.notations.slice(0, state.position);
      setResult({ view, ...saveSolve(view, notations, lastTurnTime) });
    };

    const onVisibilityChanged = () =>
      document.hidden ? stopwatch.pause() : stopwatch.resume();

    const intervalId = setInterval(() => {
      if (!isDone) setClock({ view, time: stopwatch.getTime() });
    }, 100);
    threeAppActions.addPlayerChangedListener(onPlayerChanged);
    document.addEventListener("visibilitychange", onVisibilityChanged);
    return () => {
      clearInterval(intervalId);
      threeAppActions.removePlayerChangedListener(onPlayerChanged);
      document.removeEventListener("visibilitychange", onVisibilityChanged);
    };
  }, [threeAppActions, view, isShowingMoves, stageId, cubeSize, step]);

  const litIds = usePieceFocus({
    cubeSize,
    playerState,
    view,
    isTimed: !isShowingMoves,
  });

  usePauses({ playerState, groups: [view.cube.solution] });

  const isDone = result?.view === view;
  const time = isDone ? result.time : clock.view === view ? clock.time : 0;

  const showMoves = () => {
    saveNeededHelp(id);
    saveForgotten(id);
    setView({ ...view, isShowingMoves: true, hadHelp: true });
  };

  const tryAgain = () => setView({ ...view, isShowingMoves: false });

  // The clock goes on, so that starting again is not a way to win time.
  const restart = () => threeAppActions.seek(0);

  const turnButtons = !isShowingMoves && !isDone && keys.isOpen && (
    <TurnButtons
      isNarrow
      hasFastLayers={!step && (!letterKind || hasMiddle)}
      turnMode={settings.turnMode}
      cubeSize={cubeSize}
      layers={findLayers()}
    />
  );

  return (
    <>
      <TopBar
        title={getTitle(source)}
        onBack={onBack}
        actions={
          <>
            {letterKind && <LetterMap letterKind={letterKind} />}
            {isShowingMoves && <FocusButton />}
          </>
        }
      >
        {isReview && (
          <Typography variant="body2">{review.left(due.length)}</Typography>
        )}
      </TopBar>
      <PracticeTurnMode
        key={stageId}
        cubeSize={cubeSize}
        startMode={isBig || hasMiddle ? "layers" : "faces"}
        canChoose={!isShowingMoves}
      />
      <CaseFigure
        playerState={playerState}
        view={view}
        viewKey={view.cube.setup}
        stageId={stageId}
      />
      <Square1Figure
        pieces={playerState.cube}
        shown={getStage(stageId).shown}
        lit={litIds}
      />
      <StyledPanel>
        <StyledWords>
          {!isShowingMoves && !hadHelp && !step && (
            <Typography
              role="timer"
              aria-label={trainer.time}
              sx={{
                // There, the letter is more important than the time.
                fontSize: isSetup ? "1.5rem" : "2.5rem",
                lineHeight: 1.1,
                textAlign: "center",
              }}
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              {formatTime(time)}
            </Typography>
          )}
          <Typography variant="h6" component="h2" sx={{ textAlign: "center" }}>
            {isDone || hadHelp || step ? texts.name : texts.goal}
          </Typography>
          {hadHelp && !isDone && !step && !isSetup && (
            <Typography sx={{ textAlign: "center" }}>{texts.goal}</Typography>
          )}
          {texts.task && !isDone && !isShowingMoves && (
            <StyledLessonText style={{ textAlign: "center" }}>
              <LessonText>{texts.task}</LessonText>
            </StyledLessonText>
          )}
          {isDone && (
            <>
              <Typography sx={{ textAlign: "center" }}>
                {result.message}
              </Typography>
              <Typography color="text.secondary" sx={{ textAlign: "center" }}>
                {trainer.level(
                  getTrainerState().results[id]?.level ?? 0,
                  MAX_LEVEL
                )}
              </Typography>
            </>
          )}
        </StyledWords>
        <StyledControls>
          {playerState.solutionParts.length > 0 && (
            <SolutionGuide playerState={playerState} />
          )}
          {step && !isShowingMoves ? (
            <MemoryRow
              solution={view.cube.solution}
              playerState={playerState}
              isDone={isDone}
              isInTitle
            />
          ) : (
            <MoveList
              playerState={playerState}
              groups={step && [view.cube.solution]}
              isOneRow={!isShowingMoves}
            />
          )}
          {isSetup && !isShowingMoves ? (
            <SetupSteps
              trainerCase={trainerCase}
              setup={view.cube.setup}
              playerState={playerState}
              isDone={isDone}
            >
              {turnButtons}
            </SetupSteps>
          ) : (
            turnButtons
          )}
          <StyledButtonRows>
            <StyledRow>
              <PlayerControls
                playerState={playerState}
                animationSpeed={settings.animationSpeed}
                onRestart={restart}
                isYourTurn={!isShowingMoves}
              >
                {!isShowingMoves && (
                  <TurnKeysButton keys={keys} disabled={isDone} />
                )}
              </PlayerControls>
              {!isShowingMoves && (
                <Button size="small" disabled={isDone} onClick={showMoves}>
                  {ui.showMoves}
                </Button>
              )}
            </StyledRow>
            <StyledRow data-spread="true">
              {isShowingMoves ? (
                <Button variant="outlined" onClick={tryAgain}>
                  {ui.tryMyself}
                </Button>
              ) : (
                <PracticeStatus isDone={isDone} />
              )}
              <Button
                variant="contained"
                onClick={() => setView(makeView(source, trainerCase))}
              >
                {ui.next}
              </Button>
            </StyledRow>
          </StyledButtonRows>
        </StyledControls>
      </StyledPanel>
    </>
  );
};

// trainer: from useTrainerView.
const TrainerPanel = ({ trainer: { view, setView, source }, onBack }) =>
  view ? (
    <CasePanel view={view} setView={setView} source={source} onBack={onBack} />
  ) : (
    <ReviewDone onBack={onBack} />
  );

export default TrainerPanel;
