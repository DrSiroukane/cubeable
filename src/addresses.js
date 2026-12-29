// The address follows what is on the screen, so that it can be kept, shared or opened
// again: /fr/skewb/#skewbMeet/shape is a step of a lesson, /5x5/#sheet a cheat sheet and
// /timer/#4x4 the timer. What comes after the # needs no page of its own on the server.
//
// The screens with more than one address write the rest themselves, with
// the functions of src/lessons/topics.js.
import { saveClassStep } from "./features/coach/coaching";
import { OWN_SIZES, chooseOwnSize } from "./features/own/ownCube";
import { TIMER_CATEGORIES } from "./features/timer/timerCategories";
import { chooseTimerSize } from "./features/timer/timerSolves";
import { STEPS, getPuzzle } from "./lessons/lessons";
import { getProgress, saveLastStep } from "./lessons/progress";
import {
  findPuzzle,
  getHash,
  getTopic,
  getTopicName,
  leaveTopic,
  showAddress,
  showLesson,
  showScreenOf,
} from "./lessons/topics";
import { COACH_TABS, SCREENS, TABS } from "./screenList";

const findStep = (key) => STEPS.find((step) => step.key === key);

const TOOLS = {
  own: { sizes: OWN_SIZES, choose: chooseOwnSize },
  timer: { sizes: TIMER_CATEGORIES, choose: chooseTimerSize },
};

// A tool, and the puzzle for it if there is one.
const readTool = (screenId, hash) => {
  if (screenId === "timer" && hash === "times") return { screenId: "times" };
  const { sizes, choose } = TOOLS[screenId];
  // A category that is no puzzle has its own name there: /timer/#onehanded.
  const puzzle = findPuzzle(hash) ?? hash;
  return {
    screenId,
    remember: sizes.includes(puzzle) ? () => choose(puzzle) : undefined,
  };
};

// What the address is about: { tab } or { screenId, remember }, or null for the first tab.
// remember: saves the part that the screen reads from there, such as the step.
export const readPlace = () => {
  const { puzzle, screenId } = getTopic() ?? {};
  const hash = getHash();
  if (screenId) return readTool(screenId, hash);
  if (!hash) return null;
  if ([...TABS, ...COACH_TABS].includes(hash)) return { tab: hash };

  const step = findStep(hash);
  if (step) {
    return {
      screenId: `learn${getPuzzle(step.lesson)}`,
      remember: () => saveLastStep(step.key),
    };
  }

  const [kind, ...rest] = hash.split("/");
  const screen = SCREENS.find(
    ({ id, isOwn, isReplay }) =>
      (id === kind || id === `${kind}${puzzle}`) && !isOwn && !isReplay
  );
  if (!screen) return null;
  const classStep = screen.isCoach && findStep(rest.join("/"));
  return {
    screenId: screen.id,
    remember: classStep ? () => saveClassStep(classStep.key) : undefined,
  };
};

const showScreen = ({ id, puzzle, session, hasLessons, isOwn, isReplay }) => {
  // What they show is only on this device.
  if (isOwn) return showAddress("solver", "solution");
  if (isReplay) return showAddress("timer", "solution");
  if (id === "own") return showAddress("solver");
  if (id === "timer") return showAddress("timer");
  if (id === "times") return showAddress("timer", "times");
  if (session) return showLesson(session.puzzle, id);
  if (!puzzle) return showAddress(undefined, id);
  if (hasLessons) {
    const step = findStep(getProgress().lastStep);
    const isHere = step && getPuzzle(step.lesson) === puzzle;
    return showLesson(puzzle, isHere ? step.key : "");
  }
  return showScreenOf(puzzle, id);
};

// Nothing changes if the address is already about this screen, as it may say more.
export const showPlace = ({ screen, tab, firstTab }) => {
  if (screen) {
    const isSolution = screen.isOwn || screen.isReplay;
    if (isSolution || readPlace()?.screenId !== screen.id) showScreen(screen);
  } else if (tab !== firstTab) showAddress(undefined, tab);
  // A page of a puzzle is the first tab too.
  else showAddress(getTopicName(getTopic()?.puzzle));
};

// For somebody who comes with a link, or loads the page again. The way back from a screen
// leads to the main page.
export const openPlaceOfLink = () => {
  const place = readPlace();
  if (!place) return;
  const { tab, screenId, remember } = place;
  remember?.();
  if (window.history.state) return;
  if (tab) {
    window.history.replaceState({ tab }, "");
    return;
  }
  const address = window.location.href;
  leaveTopic(null);
  window.history.pushState({ screenId }, "", address);
};

// Somebody may type or paste another address of the page that is open. The browser stays
// on that page then, with nothing in its history for the new address. This must listen
// before the app does, which would show the main menu.
export const listenForLinks = () =>
  window.addEventListener("popstate", (event) => {
    if (window.history.state || !readPlace()) return;
    event.stopImmediatePropagation();
    window.location.reload();
  });
