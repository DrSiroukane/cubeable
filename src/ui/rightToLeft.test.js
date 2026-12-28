import { expect, it } from "vitest";

const STYLES = import.meta.glob("../**/*.styles.js", {
  query: "?raw",
  import: "default",
  eager: true,
});

// In Arabic the plugin swaps "left" and "right" where a variable gets its value, but not
// where it is used. The colours of the two hands were swapped that way.
it("no variable of the styles has a side in its name", () => {
  expect(Object.keys(STYLES).length).toBeGreaterThan(5);
  for (const [path, css] of Object.entries(STYLES)) {
    expect(css.match(/--[\w-]*(left|right)[\w-]*\s*:/gi), path).toBeNull();
  }
});
