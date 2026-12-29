import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { openPlaceOfLink, readPlace, showPlace } from "./addresses";
import { getCoaching } from "./features/coach/coaching";
import { getOwnCube } from "./features/own/ownCube";
import { getTimerSize } from "./features/timer/timerSolves";
import { STEPS, getPuzzle } from "./lessons/lessons";
import { getProgress, saveLastStep } from "./lessons/progress";
import { showLesson } from "./lessons/topics";
import { COACH_TABS, SCREENS, TABS } from "./screenList";

const visit = (address, state = null) =>
  window.history.replaceState(state, "", address);

const getAddress = () => {
  const { pathname, search, hash } = window.location;
  return pathname + search + hash;
};

const goBack = async () => {
  const isBack = new Promise((resolve) =>
    window.addEventListener("popstate", resolve, { once: true })
  );
  window.history.back();
  await isBack;
};

const show = (id) => {
  const screen = SCREENS.find((one) => one.id === id);
  showPlace({ screen, tab: "learn", firstTab: "learn" });
  return getAddress();
};

beforeEach(() => window.localStorage.clear());
afterEach(() => visit("/"));

describe("the address", () => {
  it("is another one for each screen, and leads back to it", () => {
    const seen = new Set();
    for (const { id, isOwn, isReplay, hasLessons } of SCREENS) {
      visit("/cubeable/ar/");
      const address = show(id);
      expect(address).toMatch(/^\/cubeable\/ar\//);
      if (isOwn) expect(readPlace().screenId).toBe("own");
      else if (isReplay) expect(readPlace().screenId).toBe("timer");
      else if (!hasLessons) {
        expect(readPlace().screenId).toBe(id);
        expect(seen).not.toContain(address);
        seen.add(address);
      }
    }
    expect(seen.size).toBeGreaterThan(50);
  });

  it("is short", () => {
    visit("/");
    expect(show("sheet5")).toBe("/5x5/#sheet");
    expect(show("cubemegaminx")).toBe("/megaminx/#cube");
    expect(show("sheetblind4")).toBe("/blindfolded/#sheetblind4");
    expect(show("trainer")).toBe("/#trainer");
    expect(show("timer")).toBe("/timer/");
    expect(show("times")).toBe("/timer/#times");
    expect(show("replay3")).toBe("/timer/#solution");
    expect(show("own3")).toBe("/solver/#solution");
    saveLastStep("meet/turns");
    expect(show("learn3")).toBe("/3x3/#meet/turns");
    expect(show("learn5")).toBe("/5x5/");
  });

  it("leads to every step of the lessons", () => {
    for (const { key, lesson } of STEPS) {
      visit("/cubeable/fr/");
      showLesson(getPuzzle(lesson), key);
      const place = readPlace();
      expect(place.screenId).toBe(`learn${getPuzzle(lesson)}`);
    }
    readPlace().remember();
    expect(getProgress().lastStep).toBe(STEPS.at(-1).key);
  });

  it("follows the tabs, and keeps the page of a puzzle", () => {
    const showTab = (tab) =>
      showPlace({ screen: null, tab, firstTab: "learn" });
    visit("/skewb/");
    showTab("learn");
    expect(getAddress()).toBe("/skewb/");
    visit("/skewb/#nothing");
    showTab("learn");
    expect(getAddress()).toBe("/skewb/");
    for (const tab of [...TABS.slice(1), COACH_TABS[0]]) {
      showTab(tab);
      expect(getAddress()).toBe(`/#${tab}`);
      expect(readPlace()).toEqual({ tab });
    }
    showTab("learn");
    expect(getAddress()).toBe("/");
    expect(readPlace()).toBeNull();
  });

  it("keeps what a screen has added", () => {
    visit("/3x3/#sheet/lastLayer");
    expect(show("sheet3")).toBe("/3x3/#sheet/lastLayer");
    visit("/fr/timer/#skewb");
    expect(show("timer")).toBe("/fr/timer/#skewb");
  });

  it("means nothing if it is not known", () => {
    for (const address of [
      "/#nothing",
      "/3x3/#sheets",
      "/#own3",
      "/#%E0%A4%A",
    ]) {
      visit(address);
      expect(readPlace()).toBeNull();
    }
    visit("/timer/#blindfolded");
    expect(readPlace()).toEqual({ screenId: "timer" });
  });
});

describe("somebody who comes with a link", () => {
  it("opens a tool, on top of the main page", async () => {
    visit("/cubeable/fr/timer/#megaminx");
    openPlaceOfLink();
    expect(getTimerSize()).toBe("megaminx");
    expect(window.history.state).toEqual({ screenId: "timer" });
    expect(getAddress()).toBe("/cubeable/fr/timer/#megaminx");
    await goBack();
    expect(getAddress()).toBe("/cubeable/fr/");
    expect(window.history.state).toBeNull();

    visit("/timer/#onehanded");
    readPlace().remember();
    expect(getTimerSize()).toBe("onehanded");
  });

  it("opens a step, a lesson for a class, or the solver for a puzzle", () => {
    const { key } = STEPS.find(({ lesson }) => getPuzzle(lesson) === "skewb");
    visit(`/skewb/#${key}`);
    openPlaceOfLink();
    expect(window.history.state).toEqual({ screenId: "learnskewb" });
    expect(getProgress().lastStep).toBe(key);

    visit("/3x3/#coach/meet/turns");
    openPlaceOfLink();
    expect(window.history.state).toEqual({ screenId: "coach3" });
    expect(getCoaching()).toMatchObject({ step: "meet/turns", isCoach: false });

    visit("/solver/#4x4");
    openPlaceOfLink();
    expect(getOwnCube().cubeSize).toBe(4);
  });

  it("opens a tab", () => {
    visit("/#practise");
    openPlaceOfLink();
    expect(window.history.state).toEqual({ tab: "practise" });
    expect(getAddress()).toBe("/#practise");
  });

  it("leaves a puzzle, and a screen that is open already, alone", () => {
    visit("/cubeable/skewb/");
    openPlaceOfLink();
    expect(window.history.state).toBeNull();
    visit("/cubeable/timer/#times", { screenId: "times" });
    openPlaceOfLink();
    expect(window.history.state).toEqual({ screenId: "times" });
  });
});
