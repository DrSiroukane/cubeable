import { afterEach, describe, expect, it } from "vitest";
import { NORMAL_PUZZLES } from "./lessons.js";
import {
  findPuzzle,
  getTopic,
  getTopicName,
  leaveTopic,
  showAddress,
  showLesson,
  showScreenOf,
} from "./topics.js";

const visit = (address, state = null) =>
  window.history.replaceState(state, "", address);

const getAddress = () => {
  const { pathname, search, hash } = window.location;
  return pathname + search + hash;
};

afterEach(() => visit("/"));

describe("an address about one puzzle or tool", () => {
  it("is found in every language", () => {
    visit("/cubeable/pyraminx/");
    expect(getTopic()).toEqual({ puzzle: "pyraminx" });
    visit("/cubeable/fr/square-1/");
    expect(getTopic()).toEqual({ puzzle: "square1" });
    visit("/cubeable/fr/");
    expect(getTopic()).toBeUndefined();
  });

  it("becomes that of the main page, and keeps the rest", () => {
    visit("/cubeable/ar/skewb/?axesEnabled", { tab: "learn" });
    leaveTopic();
    expect(getAddress()).toBe("/cubeable/ar/?axesEnabled");
    expect(window.history.state).toEqual({ tab: "learn" });
    leaveTopic(null);
    expect(getAddress()).toBe("/cubeable/ar/?axesEnabled");
    expect(window.history.state).toBeNull();
  });

  it("follows the screen, in the same language", () => {
    visit("/cubeable/fr/index.html?axesEnabled", { tab: "me" });
    showLesson(3, "meet/turns");
    expect(getAddress()).toBe("/cubeable/fr/3x3/?axesEnabled#meet/turns");
    showScreenOf("skewb", "sheetskewb", "fast");
    expect(getAddress()).toBe("/cubeable/fr/skewb/?axesEnabled#sheet/fast");
    showScreenOf("blind2", "sheetblind2");
    expect(getAddress()).toBe("/cubeable/fr/blindfolded/?axesEnabled#sheet");
    showScreenOf("blind4", "coachblind4");
    expect(getAddress()).toBe(
      "/cubeable/fr/blindfolded/?axesEnabled#coachblind4"
    );
    showAddress();
    expect(getAddress()).toBe("/cubeable/fr/?axesEnabled");
    expect(window.history.state).toEqual({ tab: "me" });
  });

  it("has a page for each puzzle", () => {
    for (const puzzle of NORMAL_PUZZLES) {
      expect(findPuzzle(getTopicName(puzzle))).toBe(puzzle);
    }
    expect(findPuzzle("timer")).toBeUndefined();
    expect(findPuzzle("toString")).toBeUndefined();
  });
});
