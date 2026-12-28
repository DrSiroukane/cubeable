import { describe, expect, it } from "vitest";
import {
  FIGURE_BODY,
  FIGURE_COLOURS,
  FIGURE_HIDDEN,
  INK_SAVER_COLOURS,
  MINX_HIDDEN,
} from "./figureColours";

const getBrightness = (colour) => {
  const [red, green, blue] = [1, 3, 5].map((start) => {
    const part = parseInt(colour.slice(start, start + 2), 16) / 255;
    return part <= 0.03928 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

// 1 for two colours that look the same on paper without colours.
const getContrast = (...colours) => {
  const [dark, light] = colours.map(getBrightness).sort((a, b) => a - b);
  return (light + 0.05) / (dark + 0.05);
};

describe("the colours of the pictures on paper", () => {
  it("leave a line in sight between any two stickers", () => {
    for (const colour of [
      ...Object.values(FIGURE_COLOURS),
      ...Object.values(INK_SAVER_COLOURS),
    ]) {
      expect(getContrast(colour, FIGURE_BODY)).toBeGreaterThan(2);
    }
  });

  it("need less ink for the stickers that do not matter, if somebody wants that", () => {
    for (const hidden of [FIGURE_HIDDEN, MINX_HIDDEN]) {
      expect(getBrightness(INK_SAVER_COLOURS[hidden])).toBeGreaterThan(
        getBrightness(hidden)
      );
    }
    // Nobody may take them for white, or for the grey side of a Megaminx.
    expect(
      getContrast(INK_SAVER_COLOURS[FIGURE_HIDDEN], FIGURE_COLOURS.D)
    ).toBeGreaterThan(2);
    expect(
      getContrast(INK_SAVER_COLOURS[MINX_HIDDEN], FIGURE_COLOURS.grey)
    ).toBeGreaterThan(2);
  });
});
