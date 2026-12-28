import { app, coach, getLanguage, timer } from "./localization/words";
import { NAME, PAGE_WORDS } from "./localization/pageWords";
import { findTopic, getTopic } from "./lessons/topics";
import { getPuzzleName } from "./ui/puzzleName";

// The page has its titles in the links to its other languages. They are only right as
// long as the address is still about the same puzzle.
const getTitleOfPage = () => {
  const language = getLanguage();
  const link = document.querySelector(`link[hreflang="${language}"]`);
  const isSame = link && findTopic(link.href) === getTopic();
  return (isSame && link.title) || PAGE_WORDS[language].title;
};

const getName = ({ id, puzzle, session, hasLessons, isCoach }) => {
  if (id === "timer") return timer.title;
  if (id === "times") return timer.times.title;
  if (session) return coach.sessions[session.id].title;
  if (hasLessons || isCoach) return getPuzzleName(puzzle);
  return app.screens[id].title;
};

// For the tab of the browser, and its list of pages that were open.
export const getTitle = ({ screen, tab }) => {
  if (!screen && tab === "learn") return getTitleOfPage();
  return `${screen ? getName(screen) : app.tabs[tab]} · ${NAME}`;
};
