import styled from "@emotion/styled";
import { BESIDE, UPRIGHT, WIDE } from "./wide";

// Where fingers are likely, or where there is little room.
export const TOUCH = "@media (max-width: 800px), (pointer: coarse)";
export const NARROW = "@media (max-width: 800px)";
export const LOW = "@media (max-height: 500px) and (orientation: landscape)";
// A small phone, or one where the bar of the browser takes room.
const SHORT = "@media (max-height: 600px) and (orientation: portrait)";
export const SMALL = "@media (max-height: 700px) and (orientation: portrait)";

// A cube, with a bar on top and maybe a panel with everything about the cube.
export const StyledScreen = styled.main`
  position: fixed;
  inset: 0;
  box-sizing: border-box;
  padding: env(safe-area-inset-top) env(safe-area-inset-right)
    env(safe-area-inset-bottom) env(safe-area-inset-left);
  color: var(--text);
  background: var(--screen);
  display: grid;
  grid-template:
    "bar" auto
    "cube" minmax(0, 1fr)
    / minmax(0, 1fr);

  &[data-layout="player"] {
    grid-template:
      "bar" auto
      "cube" minmax(0, 1fr)
      "panel" 21rem
      / minmax(0, 1fr);
  }

  &[data-layout="lessons"] {
    grid-template:
      "bar" auto
      "cube" minmax(0, 1fr)
      "panel" minmax(0, 1fr)
      / minmax(0, 1fr);
  }

  /* The way back is always at the top on the same side. */
  ${BESIDE} {
    &[data-layout="player"],
    &[data-layout="lessons"] {
      grid-template:
        "bar bar" auto
        "cube panel" minmax(0, 1fr)
        / minmax(0, 1fr) min(29.5rem, 42vw);
    }

    &:has(> [data-contents]) {
      grid-template:
        "bar bar bar" auto
        "contents cube panel" minmax(0, 1fr)
        / min(18.5rem, 22vw) minmax(0, 1fr) min(29.5rem, 36vw);
    }
  }

  /* For a whole room, so the words need as much room as the cube. */
  &[data-layout="coach"] {
    grid-template:
      "bar bar" auto
      "cube panel" minmax(0, 1fr)
      / minmax(0, 1fr) minmax(0, 1fr);
  }

  ${NARROW} {
    &[data-layout] {
      grid-template:
        "bar" auto
        "cube" clamp(144px, var(--cube-height), 26rem)
        "panel" minmax(0, 1fr)
        / minmax(0, 1fr);
    }
  }

  ${NARROW} and (orientation: portrait) {
    /* The cube gets what the panel does not need: without words and without keys. */
    &[data-layout="player"]:not(:has([data-note], [data-has-next])) {
      grid-template-rows:
        auto clamp(144px, max(var(--cube-height), 100dvh - 27rem), 30rem)
        minmax(0, 1fr);
    }
  }

  /* Three rows of keys would leave no room for the words. */
  ${SMALL} and (max-width: 500px) {
    &[data-layout="lessons"]:has([data-many="true"]) {
      grid-template-rows: auto 144px minmax(0, 1fr);
    }
  }

  /* There is room for a bigger cube and for all of the words. */
  ${UPRIGHT} {
    &[data-layout="player"],
    &[data-layout="player"]:not(:has([data-note], [data-has-next])) {
      grid-template-rows: auto minmax(0, 1fr) 21rem;
    }
    /* A side of a real cube to type in, and its colours. */
    &[data-layout="player"]:has([data-real-cube="type"]) {
      grid-template-rows: auto minmax(0, 1fr) 28rem;
    }
    &[data-layout="lessons"] {
      grid-template-rows: auto minmax(0, 11fr) minmax(0, 9fr);
    }
  }

  ${LOW} {
    &[data-layout] {
      grid-template:
        "cube bar" auto
        "cube panel" minmax(0, 1fr)
        / minmax(0, 1fr) minmax(0, clamp(28rem, 100vw - 100vh, 40rem));
    }
  }

  &[data-busy="true"] > header {
    visibility: hidden;
  }

  #visualisation-container {
    grid-area: cube;
    position: relative;
    overflow: hidden;
    background: var(--stage-bg);

    canvas {
      position: absolute;
    }
  }
`;

// In a corner beside the cube, where a thumb gets to it.
export const StyledCorner = styled.div`
  grid-area: cube;
  align-self: end;
  justify-self: end;
  z-index: 1;
  margin: 0.5rem;

  &[data-at="start"] {
    justify-self: start;
  }

  .MuiIconButton-root {
    background: var(--surface-glass);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid var(--border);
    box-shadow: var(--shadow-card);

    &:hover {
      background: var(--surface-raised);
      border-color: var(--border-strong);
    }
  }

  ${LOW} {
    margin: 0.25rem;
  }
`;

// How the flat pictures of the top layer are drawn.
export const FIGURE_LINES = `
  rect {
    stroke: #444c58;
    stroke-width: 0.03;
  }
  path {
    fill: #16202c;
    stroke: #16202c;
    stroke-width: 0.1;
  }
  path[data-dense="true"] {
    stroke-width: 0.075;
  }
  /* Distinguish corner cycles (blue) from edge cycles (dark) on the top face. */
  [data-layer="line"] path[data-piece-kind="corner"] {
    fill: #1d4ed8;
    stroke: #1d4ed8;
  }
  /* Behind the arrows, so that they can be seen on any colour. */
  [data-layer="outline"] path {
    fill: #ffffff;
    stroke: #ffffff;
    stroke-width: 0.22;
  }
  [data-layer="outline"] path[data-dense="true"] {
    stroke-width: 0.18;
  }
`;

// In the corner on the other side of the cube. A swipe goes through it.
export const StyledFigure = styled.div`
  grid-area: cube;
  align-self: start;
  justify-self: start;
  z-index: 1;
  width: 9rem;
  margin: 1rem;
  pointer-events: none;

  svg {
    display: block;
    width: 100%;
    filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.14));
  }
  ${FIGURE_LINES}

  /* Both layers of a Square-1. */
  &[data-is-wide="true"] {
    width: 17rem;
  }

  [data-layout="coach"] & {
    width: clamp(9rem, 14vw, 17rem);
  }
  [data-layout="coach"] &[data-is-wide="true"] {
    width: clamp(16rem, 25vw, 30rem);
  }

  ${NARROW} {
    width: 84px;
    margin: 0.375rem 0.5rem;
  }

  ${LOW} {
    width: 76px;
    margin: 0.5rem;
  }
`;

export const StyledTopBar = styled.header`
  grid-area: bar;
  min-width: 0;
  padding: 0.25rem 0.375rem;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  z-index: 2;

  > div {
    flex: 1;
    min-width: 0;
  }

  ${WIDE} {
    padding: 0.375rem 0.75rem;
  }

  ${LOW} {
    padding: 0 0.25rem;
    border-inline-start: 1px solid var(--border);

    .MuiIconButton-root {
      padding: 0.5rem;
      min-width: 2.75rem;
      min-height: 2.75rem;
    }
  }
`;

// Says in the bar which step it is, where the row of the steps is out of sight.
export const StyledStepInBar = styled.div`
  display: flex;
  align-items: center;
  gap: 0.375rem;

  ${WIDE} {
    max-width: 28rem;
  }

  ${LOW} {
    &::after {
      content: attr(data-step);
      flex-shrink: 0;
      padding: 0 0.5rem;
      font-size: 0.75rem;
      color: var(--text-muted);
      font-weight: 600;
    }
  }

  ${SMALL} {
    &::after {
      content: attr(data-short-step);
      flex-shrink: 0;
      padding: 0.125rem 0.5rem;
      border-radius: 999px;
      background: var(--surface-subtle);
      font-size: 0.8125rem;
      font-weight: 600;
      color: var(--text-muted);
      font-variant-numeric: tabular-nums;
    }
  }
`;

// The words can scroll, but the buttons below them always stay in reach.
export const StyledPanel = styled.section`
  grid-area: panel;
  box-sizing: border-box;
  width: 100%;
  max-width: 54rem;
  min-height: 0;
  margin: 0 auto;
  padding: 0.625rem 1rem 0.75rem;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
  background: var(--surface);
  border-top: 1px solid var(--border);
  /* The row that stays at the bottom does not cover what has the focus. */
  scroll-padding-bottom: 4rem;
  /* The words were read before, and now their room is needed. */
  ${NARROW} {
    &:has([data-instead-of-words]) > :first-of-type {
      display: none;
    }
  }
  ${LOW} {
    border-top: 0;
    border-inline-start: 1px solid var(--border);
    &:has([data-instead-of-words]) > :first-of-type {
      display: none;
    }
  }
  /* A subtle fade above that row as long as there is more behind it. */
  background-image:
    linear-gradient(var(--surface), var(--surface)),
    linear-gradient(transparent, var(--glow));
  background-position:
    bottom,
    0 calc(100% - 3rem);
  background-size:
    100% 5.5rem,
    100% 1rem;
  background-repeat: no-repeat;
  background-attachment: local, scroll;

  /* Larger words, as a tablet and a computer are further away than a phone. */
  ${WIDE} {
    font-size: 1.0625rem;

    h1 {
      font-size: 1.5rem;
      line-height: 1.25;
      letter-spacing: -0.015em;
    }
  }

  ${UPRIGHT} {
    max-width: none;
    padding: 0.875rem 2rem 1.25rem;
  }

  ${BESIDE} {
    max-width: none;
    padding: 1.25rem 1.5rem 1rem;
    border-top: 0;
    border-inline-start: 1px solid var(--border);
  }

  /* On a phone, the words need the room. */
  ${NARROW} {
    padding-top: 0.375rem;
    padding-bottom: 0.5rem;
    gap: 0.375rem;
  }

  ${SHORT} {
    padding-top: 0.25rem;
    padding-bottom: 0.25rem;
    gap: 0.25rem;
  }

  ${LOW} {
    padding: 0.25rem 0.75rem 0.25rem;
    gap: 0.25rem;
  }
`;

export const StyledWords = styled.div`
  flex: 1 1 0;
  min-height: 4.5rem;
  overflow-y: auto;
  /* A gentle fade at the bottom as long as there is more to read. */
  background:
    linear-gradient(transparent, var(--surface) 65%) bottom / 100% 2.5rem
      no-repeat local,
    linear-gradient(transparent, var(--glow)) bottom / 100% 0.85rem no-repeat
      scroll;
  overscroll-behavior: contain;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  /* Scroll instead of squeezing the parts into each other. */
  > * {
    flex-shrink: 0;
  }

  /* In the middle, where nothing else is until there is a solution. */
  > [data-keys-help] {
    margin: auto;
  }

  /* The contents beside the cube already have the steps. */
  [data-contents] ~ section & > [data-steps] > div {
    display: none;
  }

  /* The words need the room of the row above them. The bar says which step it is. */
  ${SMALL} {
    > [data-steps] {
      order: 1;
    }
    > h1 {
      font-size: 1.125rem;
      line-height: 1.35;
    }
  }

  /* The words come first, and the title is not much bigger than them. */
  ${LOW} {
    gap: 0.25rem;

    > [data-steps] {
      order: 1;

      /* The bar already says which step it is. */
      > span {
        display: none;
      }
    }

    > h1 {
      font-size: 1.1rem;
      line-height: 1.35;
    }
  }
`;

// A long explanation scrolls too, instead of pushing the buttons off the screen.
export const StyledControls = styled.div`
  flex: 0 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;

  > * {
    flex-shrink: 0;
  }

  > [data-note] {
    flex-shrink: 1;
    overflow-y: auto;
  }

  ${SHORT} {
    gap: 0.25rem;
  }

  ${LOW} {
    gap: 0.25rem;
  }
`;

// Stays at the bottom if there is no room for everything, and covers the rest.
const AT_BOTTOM = `
  position: sticky;
  bottom: 0;
  z-index: 1;
  background: var(--surface);
  /* Also covers the edge of the panel below it. */
  box-shadow: 0 1rem var(--surface);
`;

// The rows at the bottom, next to each other if the screen is low and wide. The last
// one always stays in reach.
export const StyledButtonRows = styled.div`
  /* The last row can only move up as far as the box that it is in. */
  display: contents;

  > div {
    flex-shrink: 0;
  }

  /* So that the buttons of an exercise fit in one row on a small phone. */
  ${NARROW} {
    > :first-of-type {
      column-gap: 0;
    }
  }

  > :last-of-type {
    ${AT_BOTTOM}
    flex-wrap: nowrap;
    padding-top: 0.375rem;
    border-top: 1px solid var(--border);

    /* A long message takes two lines instead of pushing a button away. */
    > :not(button) {
      min-width: 0;
      text-align: center;
    }

    ${NARROW} {
      padding-top: 0.125rem;
    }
  }

  ${LOW} {
    ${AT_BOTTOM}
    width: 100%;
    display: flex;
    flex-flow: row wrap;
    gap: 0.25rem;
    padding-top: 0.25rem;
    border-top: 1px solid var(--border);

    > div {
      flex: 1 1 auto;
      width: auto;
      border-top: 0;
      padding-top: 0;
    }
  }
`;

// Parts next to each other, with buttons that are easy to touch.
export const StyledRow = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.25rem 0.75rem;

  &[data-spread="true"] {
    justify-content: space-between;
  }

  ${TOUCH} {
    .MuiButton-root,
    .MuiIconButton-root {
      min-height: 2.75rem;
      min-width: 2.75rem;
    }

    .MuiInputBase-root {
      min-height: 2.75rem;
    }
  }

  ${LOW} {
    column-gap: 0.25rem;

    .MuiIconButton-root {
      min-width: 2.5rem;
    }
  }
`;
