import { afterEach, describe, expect, it, vi } from "vitest";
import packageJson from "../../../package.json";
import { getFeedbackLink, isFeedbackOn } from "./form.js";

const FORM =
  "https://docs.google.com/forms/d/e/abc/viewform?usp=pp_url&entry.12=PLACE";

afterEach(() => vi.unstubAllEnvs());

describe("the form for what is unclear", () => {
  it("knows where the learner was, and nothing about them", () => {
    vi.stubEnv("VITE_FEEDBACK_FORM", FORM);
    expect(isFeedbackOn()).toBe(true);
    const link = new URL(getFeedbackLink("cross/daisy"));
    expect(link.host).toBe("docs.google.com");
    expect(Object.fromEntries(link.searchParams)).toEqual({
      usp: "pp_url",
      "entry.12": `cross/daisy | en | ${window.innerWidth}x${window.innerHeight} | ${packageJson.version}`,
      hl: "en",
    });
  });

  it("is the real one if there is no other", () => {
    vi.stubEnv("VITE_FEEDBACK_FORM", "");
    const link = new URL(getFeedbackLink("cross/daisy"));
    expect(link.href).toMatch(
      /^https:\/\/docs\.google\.com\/forms\/d\/e\/[\w-]+\/viewform\?/
    );
    expect(link.searchParams.get("entry.1709630956")).toMatch(/^cross\/daisy/);
  });

  it("also works before the first lesson", () => {
    vi.stubEnv("VITE_FEEDBACK_FORM", FORM);
    const link = new URL(getFeedbackLink(null));
    expect(link.searchParams.get("entry.12")).toMatch(/^- \| en \| /);
  });
});
