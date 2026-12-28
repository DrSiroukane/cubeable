// The addresses that open the app at one puzzle or tool, such as /pyraminx/ or
// /fr/timer/, for search engines and for links that somebody shares.
// scripts/pagesPlugin.js makes a page for each, with the words of
// src/localization/topicWords.js.
export const TOPICS = {
  "3x3": { puzzle: 3 },
  "2x2": { puzzle: 2 },
  pyraminx: { puzzle: "pyraminx" },
  skewb: { puzzle: "skewb" },
  "square-1": { puzzle: "square1" },
  megaminx: { puzzle: "megaminx" },
  "4x4": { puzzle: 4 },
  "5x5": { puzzle: 5 },
  blindfolded: { puzzle: "blind2" },
  solver: { screenId: "own" },
  timer: { screenId: "timer" },
};

const findName = (pathname) =>
  pathname.split("/").find((part) => Object.hasOwn(TOPICS, part));

// What the address is about, or undefined for the main page.
export const getTopic = () => TOPICS[findName(window.location.pathname)];

// The address becomes that of the main page, in the same language.
export const leaveTopic = (state = window.history.state) => {
  const { pathname, search } = window.location;
  const main = pathname.replace(`/${findName(pathname)}/`, "/");
  window.history.replaceState(state, "", main + search);
};

// A tool opens at once, and the way back leads to the main page.
export const openToolOfLink = () => {
  const { screenId } = getTopic() ?? {};
  if (!screenId || window.history.state) return;
  const address = window.location.href;
  leaveTopic(null);
  window.history.pushState({ screenId }, "", address);
};
