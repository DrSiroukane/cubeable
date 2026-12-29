import { render } from "@testing-library/react";
import { expect, it } from "vitest";
import { MARKS, markWords } from "../../localization/markWords";
import { StyledPage } from "./Sheet.styles";

const ALL_COLOURS =
  "light green, light blue, pink, cream, purple, white, yellow, green, blue, orange, red";

// Every rule of the styles on the page.
const readRules = () =>
  [...document.styleSheets].flatMap(({ cssRules }) =>
    [...cssRules].map(({ cssText }) => cssText)
  );

it("shows each colour in the words as a small sticker, also with its sign", () => {
  render(<StyledPage />);
  const names = markWords(ALL_COLOURS, MARKS.en)
    .map(({ colour }) => colour)
    .filter(Boolean);
  expect(names).toHaveLength(11);
  const signs = names.map((name) => {
    const rules = readRules().filter(
      (rule) =>
        rule.includes(`[data-colour="${name}"]`) && rule.includes("not(code *)")
    );
    const findStyle = (theme) =>
      rules.find((rule) => rule.startsWith(theme) && rule.includes("::before"));
    expect(findStyle('[data-theme="light"]')).toContain("background-color");
    const sign = findStyle('[data-signs="true"]');
    expect(sign).toContain("data:image/svg+xml");
    return sign.match(/url\(.*\)/)[0];
  });
  expect(new Set(signs).size).toBe(11);
});
