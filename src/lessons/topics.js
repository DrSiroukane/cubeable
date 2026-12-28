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

// What an address is about, or undefined for the main page.
export const findTopic = (pathname) => TOPICS[findName(pathname)];

export const getTopic = () => findTopic(window.location.pathname);

export const findPuzzle = (name) =>
  Object.hasOwn(TOPICS, name) ? TOPICS[name].puzzle : undefined;

export const getTopicName = (puzzle) =>
  puzzle && Object.keys(TOPICS).find((name) => TOPICS[name].puzzle === puzzle);

// What comes after the #. src/addresses.js says what it means.
export const getHash = () => window.location.hash.slice(1);

// base: the main page in the same language, also from /fr/index.html. rest: the puzzle.
export const splitAddress = (pathname) => {
  const name = findName(pathname);
  const base = pathname.replace(`/${name}/`, "/").replace(/[^/]*$/, "");
  return { base, rest: name ? `${name}/` : "" };
};

const getMain = () => splitAddress(window.location.pathname).base;

// In the place of the address that is there, so the way back stays the same.
// name: one of TOPICS, or nothing for the main page.
export const showAddress = (name, hash = "", state = window.history.state) => {
  const { href, search } = window.location;
  const folder = name ? `${name}/` : "";
  const end = hash ? `#${hash}` : "";
  const address = new URL(`${getMain()}${folder}${search}${end}`, href).href;
  if (address !== href) window.history.replaceState(state, "", address);
};

// All the ways to solve blindfolded share one page.
export const showLesson = (puzzle, stepKey) =>
  showAddress(getTopicName(puzzle) ?? "blindfolded", stepKey);

// screenId: ends with the puzzle, which the page already says: /5x5/#sheet. Only most of
// those for solving blindfolded keep it: /blindfolded/#sheetblind4.
export const showScreenOf = (puzzle, screenId, detail) => {
  const kind = getTopicName(puzzle)
    ? screenId.slice(0, -`${puzzle}`.length)
    : screenId;
  showLesson(puzzle, detail ? `${kind}/${detail}` : kind);
};

// The address becomes that of the main page, in the same language.
export const leaveTopic = (state = window.history.state) => {
  window.history.replaceState(state, "", getMain() + window.location.search);
};
