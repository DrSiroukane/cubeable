import { useEffect, useSyncExternalStore } from "react";
import { getCoaching, subscribeToCoaching } from "./features/coach/coaching";
import { getCubeOptions } from "./cube/cubeOptions";
import HomeScreen from "./features/home/HomeScreen";
import { getPuzzle } from "./lessons/lessons";
import { saveLastStep } from "./lessons/progress";
import { leaveTopic } from "./lessons/topics";
import { useNavigation } from "./navigation";
import { showPlace } from "./addresses";
import { getTitle } from "./pageTitle";
import { COACH_TABS, SCREENS, TABS } from "./screenList";
import {
  CubeScreen,
  OwnCubeScreen,
  SessionScreen,
  SheetScreen,
  TimerScreen,
  TimesScreen,
} from "./screens";
import { chooseOwnSize, getOwnCube } from "./features/own/ownCube";
import UnsavedNotice from "./features/backup/UnsavedNotice";
import { getOther } from "./puzzles/puzzles";
import { useQueryParams } from "./useQueryParams";
import { getWatchingSpeed } from "./cube/watching";

// The example app takes its cube size from the URL and lets the user change it.
// The other screens are each dedicated to a single cube size.
const getScreenOptions = (
  { isExample, cubeSize, hasPlayer, hasLessons, isCoach },
  options,
  hasOwnSpeed
) =>
  isExample
    ? options
    : {
        ...options,
        ...(!hasOwnSpeed && { animationSpeed: getWatchingSpeed() }),
        cubeSize,
        cubeSizeLocked: true,
        playerEnabled: Boolean(hasPlayer),
        // The words of a lesson are about a cube that stands the right way up.
        canTurnOver: !hasLessons && !isCoach,
      };

const Screens = () => {
  const { isCoach } = useSyncExternalStore(subscribeToCoaching, getCoaching);
  const tabs = isCoach ? COACH_TABS : TABS;
  const {
    tab,
    screen,
    data,
    selectTab,
    openScreen,
    replaceScreen,
    closeScreen,
  } = useNavigation(tabs, SCREENS);
  const queryParams = useQueryParams();

  useEffect(() => {
    showPlace({ screen, tab, firstTab: tabs[0] });
    // A sheet has its own, for the name of the PDF.
    if (!screen?.isSheet) document.title = getTitle({ screen, tab });
  }, [screen, tab, tabs]);

  // The lessons always open where the learner stopped.
  const openStep = (step) => {
    saveLastStep(step.key);
    // From now on, the main page shows this lesson.
    leaveTopic();
    openScreen(`learn${getPuzzle(step.lesson)}`);
  };

  // On top of the lesson, so that the way back leads to the same step.
  const openOwnCube = () => {
    chooseOwnSize(screen.cubeSize);
    openScreen("own");
  };

  // A mix is made with white on top, and the cubes of the app begin with yellow on top.
  const openReplay = (cubeSize, scramble) => {
    const { isMixedAsHeld, turnToMix = "z2" } = getOther(cubeSize) ?? {};
    openScreen(`replay${cubeSize}`, {
      setup: isMixedAsHeld ? scramble : `${turnToMix} ${scramble}`,
    });
  };

  if (screen?.id === "timer") {
    return (
      <TimerScreen
        onOpenTimes={() => openScreen("times")}
        onShowMix={openReplay}
        onLearn={() => selectTab("learn")}
        onBack={closeScreen}
      />
    );
  }
  if (screen?.id === "times") {
    return (
      <TimesScreen
        openKey={data?.solveKey}
        // The way back leads to the same time in the list.
        onShowMix={(cubeSize, scramble, solveKey) => {
          replaceScreen("times", { solveKey });
          openReplay(cubeSize, scramble);
        }}
        onBack={closeScreen}
      />
    );
  }
  if (screen?.isSheet) {
    return (
      <SheetScreen
        key={screen.id}
        puzzle={screen.puzzle}
        onBack={closeScreen}
      />
    );
  }

  if (screen?.isPlan) {
    return (
      <SessionScreen
        key={screen.id}
        session={screen.session}
        onBack={closeScreen}
        onOpenScreen={openScreen}
        onOpenNext={replaceScreen}
      />
    );
  }

  if (screen?.id === "own") {
    return (
      <OwnCubeScreen
        onBack={closeScreen}
        onOpenSolution={(cubeSize) => openScreen(`own${cubeSize}`)}
      />
    );
  }

  const getGivenSetup = () => {
    if (screen.isReplay) return data?.setup ?? "";
    return screen.isOwn ? getOwnCube().setups[screen.cubeSize] : undefined;
  };

  return screen ? (
    <CubeScreen
      key={screen.id}
      screenId={screen.id}
      options={getScreenOptions(
        screen,
        getCubeOptions(queryParams),
        queryParams.has("animationSpeed")
      )}
      showSettings={Boolean(screen.isExample)}
      showLessons={Boolean(screen.hasLessons)}
      puzzle={screen.puzzle}
      isCoach={screen.isCoach}
      session={screen.session}
      startRound={screen.startRound}
      trainerSource={screen.trainerSource}
      givenSetup={getGivenSetup()}
      isReplay={screen.isReplay}
      onOpenOwnCube={openOwnCube}
      backToMainMenu={closeScreen}
    />
  ) : (
    <HomeScreen
      tabs={tabs}
      tab={tab}
      onSelectTab={selectTab}
      onOpenScreen={openScreen}
      onOpenStep={openStep}
    />
  );
};

const App = () => (
  <>
    <Screens />
    <UnsavedNotice />
  </>
);

export default App;
