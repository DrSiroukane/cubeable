import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { Button, Stack, Typography } from "@mui/material";
import { FocusButton } from "./cube/FocusButton";
import { BLIND_PUZZLES } from "./lessons/lessons";
import HoldProvider from "./ui/HoldProvider";
import { useHoldColours } from "./ui/useHoldColours";
import LessonPanel from "./features/lessons/LessonPanel";
import MovePlayer from "./features/solve/MovePlayer";
import MoveStep from "./cube/MoveStep";
import { StyledScreen } from "./ui/Screen.styles";
import SettingsButton from "./SettingsButton";
import SideButton from "./cube/SideButton";
import TopBar from "./ui/TopBar";
import { getAppearance, subscribeToAppearance } from "./ui/appearance";
import CoachPanel from "./features/coach/CoachPanel";
import { ThreeAppActionsProvider } from "./context";
import { app, ui } from "./localization/words";
import { getSolveMethod } from "./cube/solveMethods";
import { isOwnPyramidSwapped } from "./features/own/ownCube";
import { setSwappedColours } from "./puzzles/pyramid/pyramidColours";
import { PYRAMID } from "./puzzles/pyramid/pyramidMoves";
import threeApp from "./three-app";
import TrainerPanel from "./features/trainer/TrainerPanel";
import { useTrainerView } from "./features/trainer/useTrainerView";
import { FreeTurnMode } from "./cube/TurnMode";
import { TipsProvider } from "./localization/useWriteMoves";

const USUAL_COLOURS = { U: "U", R: "R", F: "F", D: "D", L: "L", B: "B" };

const getLayout = (playerEnabled, hasSidePanel, isCoach) => {
  if (isCoach) return "coach";
  if (hasSidePanel) return "lessons";
  return playerEnabled ? "player" : undefined;
};

const CubeControls = ({
  title,
  options,
  showSettings,
  isOwnCube,
  isReplay,
  backToMainMenu,
}) => (
  <>
    <TopBar title={title} onBack={backToMainMenu}>
      {options.playerEnabled && <FocusButton />}
      {showSettings && (
        <SettingsButton
          showSettings={showSettings}
          backToMainMenu={backToMainMenu}
        />
      )}
    </TopBar>
    {options.playerEnabled && options.cubeSize > 2 && (
      <FreeTurnMode cubeSize={options.cubeSize} />
    )}
    {options.playerEnabled ? (
      <MovePlayer
        isOwnCube={isOwnCube}
        isReplay={isReplay}
        onChangeColours={backToMainMenu}
      />
    ) : (
      <MoveStep />
    )}
  </>
);

// The colours of the learner on the cube, for solving blindfolded.
const HoldOnCube = ({ threeAppActions }) => {
  const colours = useHoldColours();
  const hadColours = useRef(false);
  useEffect(() => {
    // A review can go on with a case that is not about it. Other puzzles have no such sides.
    if (!colours && !hadColours.current) return;
    hadColours.current = true;
    threeAppActions.setSideColours(colours ?? USUAL_COLOURS);
  }, [threeAppActions, colours]);
  return null;
};

// givenSetup: the moves that mix the cube, to solve it at once.
const CubeView = ({
  screenId,
  options,
  showSettings,
  showLessons,
  puzzle,
  isCoach = false,
  session,
  startRound,
  trainer,
  givenSetup,
  isReplay = false,
  onOpenOwnCube,
  backToMainMenu,
}) => {
  const isSwapped =
    [`own${PYRAMID}`, `replay${PYRAMID}`].includes(screenId) &&
    isOwnPyramidSwapped();
  // Before the first words, and not for the screens after this one.
  setSwappedColours(isSwapped);
  useLayoutEffect(() => {
    setSwappedColours(isSwapped);
    return () => setSwappedColours(false);
  }, [isSwapped]);
  const containerRef = useRef(null);
  const [initialOptions] = useState(options);
  const [initialSetup] = useState(givenSetup);
  const hasSidePanel = showLessons || isCoach || Boolean(trainer);
  // Only the free cubes have a choice.
  const [initialMethod] = useState(
    options.playerEnabled && !hasSidePanel
      ? getSolveMethod(options.cubeSize)
      : undefined
  );
  const [threeAppActions, setThreeAppActions] = useState(null);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    const actions = threeApp(initialOptions);
    let isCurrent = true;

    const start = async () => {
      try {
        await actions.init(containerRef.current);
        if (!isCurrent) return;
        if (initialMethod) actions.setSolveMethod(initialMethod);
        if (initialSetup !== undefined) actions.showSetup(initialSetup);
        setThreeAppActions(actions);
      } catch (error) {
        console.error("Failed to initialise the cube:", error);
        if (isCurrent) setHasFailed(true);
      }
    };

    start();

    return () => {
      isCurrent = false;
      actions.dispose();
    };
  }, [initialOptions, initialSetup, initialMethod]);

  // Only now, as on a slow device the solution could be ready before the controls are
  // there to hear about it. Their effects run before this one.
  useEffect(() => {
    if (initialSetup !== undefined) threeAppActions?.solve();
  }, [threeAppActions, initialSetup]);

  const { hasSigns } = useSyncExternalStore(
    subscribeToAppearance,
    getAppearance
  );
  useEffect(() => {
    if (hasSigns) threeAppActions?.setSigns(true);
  }, [threeAppActions, hasSigns]);

  if (hasFailed) {
    return (
      <Stack
        component="main"
        spacing={2}
        sx={{
          minHeight: "100dvh",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          p: 3,
          boxSizing: "border-box",
        }}
      >
        <Stack
          spacing={1.5}
          sx={{
            maxWidth: "24rem",
            p: 3,
            borderRadius: "var(--radius-lg)",
            backgroundColor: "var(--surface)",
            border: "1px solid var(--border)",
            boxShadow: "var(--shadow-card)",
          }}
        >
          <Typography variant="h6" component="h1">
            {ui.cubeFailed}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {ui.cubeFailedHelp}
          </Typography>
          <Button
            variant="contained"
            sx={{ minHeight: 44 }}
            onClick={backToMainMenu}
          >
            {ui.backToMainMenu}
          </Button>
        </Stack>
      </Stack>
    );
  }

  // A presentation says itself which lesson it is about.
  const title = app.screens[screenId]?.title;
  const isBlind =
    BLIND_PUZZLES.includes(puzzle) ||
    Boolean(trainer?.view?.trainerCase.letterKind);

  return (
    <HoldProvider isBlind={isBlind}>
      <TipsProvider value={options.cubeSize === PYRAMID}>
        <StyledScreen
          data-layout={getLayout(options.playerEnabled, hasSidePanel, isCoach)}
        >
          <div id="visualisation-container" ref={containerRef} />
          {threeAppActions ? (
            <ThreeAppActionsProvider threeAppActions={threeAppActions}>
              <HoldOnCube threeAppActions={threeAppActions} />
              {options.playerEnabled && <SideButton />}
              {showLessons && (
                <LessonPanel
                  puzzle={puzzle}
                  onBack={backToMainMenu}
                  onOpenOwnCube={onOpenOwnCube}
                />
              )}
              {isCoach && (
                <CoachPanel
                  puzzle={puzzle}
                  session={session}
                  startRound={startRound}
                  onBack={backToMainMenu}
                />
              )}
              {trainer && (
                <TrainerPanel trainer={trainer} onBack={backToMainMenu} />
              )}
              {!hasSidePanel && (
                <CubeControls
                  title={title}
                  options={options}
                  showSettings={showSettings}
                  isOwnCube={givenSetup !== undefined && !isReplay}
                  isReplay={isReplay}
                  backToMainMenu={backToMainMenu}
                />
              )}
            </ThreeAppActionsProvider>
          ) : (
            <TopBar title={title} onBack={backToMainMenu} />
          )}
        </StyledScreen>
      </TipsProvider>
    </HoldProvider>
  );
};

const TrainerView = ({ trainerSource, options, ...props }) => {
  const trainer = useTrainerView(trainerSource);
  const { shape } = trainer;
  return (
    <CubeView
      key={shape ?? "cube"}
      options={shape ? { ...options, cubeSize: shape } : options}
      trainer={trainer}
      {...props}
    />
  );
};

const CubeScreen = (props) =>
  props.trainerSource ? <TrainerView {...props} /> : <CubeView {...props} />;

export default CubeScreen;
