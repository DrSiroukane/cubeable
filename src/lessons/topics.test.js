import { afterEach, describe, expect, it } from "vitest";
import { getTopic, leaveTopic, openToolOfLink } from "./topics.js";

const visit = (address, state = null) =>
  window.history.replaceState(state, "", address);

const getAddress = () => window.location.pathname + window.location.search;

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

  it("opens a tool, on top of the main page", async () => {
    visit("/cubeable/fr/timer/");
    openToolOfLink();
    expect(window.history.state).toEqual({ screenId: "timer" });
    expect(getAddress()).toBe("/cubeable/fr/timer/");
    const isBack = new Promise((resolve) =>
      window.addEventListener("popstate", resolve, { once: true })
    );
    window.history.back();
    await isBack;
    expect(getAddress()).toBe("/cubeable/fr/");
    expect(window.history.state).toBeNull();
  });

  it("leaves a puzzle, and a tool that is open already, alone", () => {
    visit("/cubeable/skewb/");
    openToolOfLink();
    expect(window.history.state).toBeNull();
    visit("/cubeable/timer/", { screenId: "times" });
    openToolOfLink();
    expect(window.history.state).toEqual({ screenId: "times" });
  });
});
