import styled from "@emotion/styled";
import { DESKTOP, LARGE, WIDE } from "./wide";

const RAIL = "5.5rem";
const SIDEBAR = "15.5rem";

export const StyledHome = styled.div`
  min-height: 100dvh;

  main {
    box-sizing: border-box;
    max-width: 40rem;
    margin: 0 auto;
    padding: calc(1.25rem + env(safe-area-inset-top))
      calc(1rem + env(safe-area-inset-right))
      calc(6rem + env(safe-area-inset-bottom))
      calc(1rem + env(safe-area-inset-left));
    display: grid;
    gap: 1rem;
  }

  /* Hero card emphasis for FirstCard and ContinueCard. */
  [data-hero="true"] {
    position: relative;
    overflow: hidden;
    background:
      linear-gradient(155deg, var(--accent-soft) 0%, transparent 58%),
      var(--surface);
    border-color: var(--accent-border);
  }

  > nav {
    position: fixed;
    z-index: 10;
    right: 0;
    bottom: 0;
    left: 0;
    padding-bottom: env(safe-area-inset-bottom);
    background: var(--surface-glass);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    border-top: 1px solid var(--border);
    box-shadow: none;
  }

  .MuiBottomNavigation-root {
    height: 4rem;
    padding-inline: 0.375rem;
    background: transparent;
  }

  .MuiBottomNavigationAction-root {
    border-radius: var(--radius-md);
    margin: 0.375rem 0.125rem;
    padding: 0.25rem 0.25rem;
    color: var(--text-muted);
    transition:
      background-color var(--transition-fast),
      color var(--transition-fast);

    .MuiBottomNavigationAction-label {
      font-size: 0.75rem;
      font-weight: 500;
      margin-top: 0.125rem;
    }

    &.Mui-selected {
      color: var(--accent);
      background: var(--accent-soft);

      .MuiBottomNavigationAction-label {
        font-size: 0.75rem;
        font-weight: 700;
      }
    }
  }

  /* The menu goes to the side, where a wide screen has room to spare. */
  ${WIDE} {
    padding-inline-start: ${RAIL};

    main {
      max-width: 76rem;
      padding: calc(1.75rem + env(safe-area-inset-top)) 2rem 3rem;
      gap: 1.25rem;
    }

    > nav {
      top: 0;
      inset-inline: 0 auto;
      box-sizing: border-box;
      width: ${RAIL};
      padding-block: calc(1.25rem + env(safe-area-inset-top)) 1.25rem;
      background: var(--surface);
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
      border-top: 0;
      border-inline-end: 1px solid var(--border);
      overflow-y: auto;
    }

    .MuiBottomNavigation-root {
      height: auto;
      flex-direction: column;
      align-items: stretch;
      gap: 0.375rem;
      padding: 0 0.5rem;
    }

    .MuiBottomNavigationAction-root {
      flex: none;
      min-width: 0;
      max-width: none;
      min-height: 4rem;
      margin: 0;
      padding: 0.5rem 0.25rem;
      border-radius: var(--radius-md);

      &:hover {
        background: var(--soft);
        color: var(--text);
      }
      &.Mui-selected {
        background: var(--accent-soft);
        color: var(--accent);
      }
    }
  }

  ${DESKTOP} {
    padding-inline-start: ${SIDEBAR};

    main {
      padding-inline: 2.5rem;
    }

    > nav {
      width: ${SIDEBAR};
      padding-top: 1.5rem;
    }

    .MuiBottomNavigation-root {
      gap: 0.25rem;
      padding: 0 0.875rem;
    }

    .MuiBottomNavigationAction-root {
      min-height: 3rem;
      padding: 0 0.875rem;
      flex-direction: row;
      justify-content: flex-start;
      gap: 0.875rem;
      border-radius: var(--radius-md);

      .MuiBottomNavigationAction-label {
        font-size: 0.95rem;
        margin-top: 0;
      }
      &.Mui-selected .MuiBottomNavigationAction-label {
        font-size: 0.95rem;
        font-weight: 700;
      }
    }
  }

  ${LARGE} {
    main {
      max-width: 94rem;
    }
  }
`;

// The icon on a tablet rail, and the full brand lockup on desktop.
export const StyledBrand = styled.div`
  display: none;

  ${WIDE} {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 0.5rem 1.25rem;
    font-size: 1.15rem;
    font-weight: 700;
    letter-spacing: -0.02em;

    > span {
      display: none;
    }

    svg {
      width: 2.25rem;
      height: 2.25rem;
    }
  }

  ${DESKTOP} {
    justify-content: flex-start;
    gap: 0.75rem;
    padding: 0 1.5rem 1.75rem;

    > span {
      display: inline;
    }
  }
`;

// Cards that are beside each other on a wide screen. On a phone, it is as if this was
// not there. data-wide: a card that takes a whole row.
export const StyledCards = styled.div`
  display: contents;

  ${WIDE} {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;

    > [data-wide="true"],
    > :only-child {
      grid-column: 1 / -1;
    }
    /* So that a card that opens does not stretch the one beside it. */
    &[data-kind="tools"] {
      align-items: start;
    }
    /* Where to go on matters most. */
    &[data-kind="start"] {
      grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
    }
    &[data-kind="start"]:has(> :empty) {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  ${DESKTOP} {
    gap: 1.25rem;
  }
`;

// The cubes of the Learn tab. An open one comes first and takes a whole row, and the three
// others share the next one. Collapsed cards align their header, lesson, and footer rows
// across each row via CSS subgrid so dividers and progress bars form straight lines.
export const StyledPuzzles = styled(StyledCards)`
  > [data-puzzle-card="true"] {
    display: flex;
    flex-direction: column;
  }

  ${WIDE} {
    > [data-puzzle-card="true"][data-wide="false"] {
      display: grid;
      grid-row: span 3;
      grid-template-rows: subgrid;
      row-gap: 0;
    }

    > [data-puzzle-card="true"][data-wide="false"] > [data-header="true"] {
      grid-row: 1;
      align-items: stretch;

      > svg {
        align-self: flex-start;
      }
      > div {
        display: flex;
        flex-direction: column;
        gap: 0.45rem;

        .MuiLinearProgress-root {
          margin-top: auto;
        }
      }
      > [data-percent="true"] {
        align-self: flex-start;
        padding-top: 0.2rem;
      }
    }

    > [data-puzzle-card="true"][data-wide="false"] > [data-lesson="true"] {
      grid-row: 2;
      display: flex;
      flex-direction: column;

      > div {
        min-height: 3.35rem;
      }
      > ol {
        margin-top: auto;
      }
    }

    > [data-puzzle-card="true"][data-wide="false"] > [data-actions="true"] {
      grid-row: 3;
      margin-top: 0;
    }

    > [data-wide="true"] ~ :last-child:nth-child(even) {
      grid-column: 1 / -1;
    }
  }

  ${DESKTOP} {
    &:has(> [data-wide="true"]) {
      grid-template-columns: repeat(3, minmax(0, 1fr));

      > :last-child:nth-child(even) {
        grid-column: auto;
      }
    }
  }

  ${LARGE} {
    &:not(:has(> [data-wide="true"])) {
      grid-template-columns: repeat(4, minmax(0, 1fr));

      /* Keep 4-column card footers uniformly stacked instead of inconsistent wrapping. */
      > [data-puzzle-card="true"][data-wide="false"] > [data-actions="true"] {
        flex-direction: column;
      }
    }
  }
`;

// Cards below each other in one of the columns.
export const StyledCardColumn = styled.div`
  display: contents;

  ${WIDE} {
    display: grid;
    align-content: start;
    gap: inherit;
  }
`;

// The cubes to choose from, with a big picture where there is room for it.
export const StyledTiles = styled(StyledCards)`
  .MuiCard-root {
    transition:
      transform var(--transition-fast),
      border-color var(--transition-fast),
      box-shadow var(--transition-fast);

    &:hover {
      border-color: var(--accent-border);
      box-shadow: var(--shadow-hover);
      transform: translateY(-2px);
    }

    &:hover svg {
      transform: scale(1.04);
    }
  }

  svg {
    transition: transform var(--transition-fast);
  }

  ${WIDE} {
    .MuiCardActionArea-root {
      height: 100%;
    }
    .MuiCardActionArea-root > div {
      height: 100%;
      box-sizing: border-box;
      flex-direction: column;
      justify-content: flex-start;
      gap: 1.25rem;
      padding: 2rem 1.5rem;
      text-align: center;
    }
    .MuiCardActionArea-root > div > div {
      flex: none;
    }
    svg {
      width: 5.5rem;
      height: 5.5rem;
    }
  }

  ${DESKTOP} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

// The words of a card, and on a wide screen a big picture beside them.
export const StyledContinue = styled.div`
  > svg {
    display: none;
  }

  ${WIDE} {
    height: 100%;
    display: flex;
    align-items: center;
    gap: 2rem;
    padding: 0.5rem;
    box-sizing: border-box;

    > div {
      flex: 1;
      min-width: 0;
    }
    > svg {
      display: block;
      order: 1;
      width: 7rem;
      height: 7rem;
      filter: drop-shadow(0 8px 18px rgba(0, 0, 0, 0.16));
    }
  }

  ${DESKTOP} {
    justify-content: space-between;
    padding-inline-end: 2.5rem;

    /* Longer lines and buttons would not help anybody. */
    > div {
      max-width: 46rem;
    }
    > svg {
      width: 8.75rem;
      height: 8.75rem;
    }
  }
`;

// Below the main button of the first card.
export const StyledFirstChoices = styled.div`
  margin-top: 0.75rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;

  > * {
    flex: 1 1 auto;
    min-height: 44px;
    background: var(--surface-subtle);
    border: 1px solid var(--border);

    &:hover {
      background: var(--accent-soft);
      border-color: var(--accent-border);
    }
  }
`;

// The buttons at the end of a card.
export const StyledCardButtons = styled.div`
  margin-top: auto;
  border-top: 1px solid var(--border);
  padding: 0.375rem 0.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;

  ${WIDE} {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 0.375rem;

    /* Twice, as it must count more than the full width of the buttons. */
    && > * {
      flex: 1 1 auto;
      width: auto;
      white-space: nowrap;
    }
  }
`;

export const StyledHeading = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin: -0.25rem 0 0.25rem;

  > div {
    display: inline-flex;
    align-items: center;
    gap: 0.125rem;
    padding: 0.25rem;
    border-radius: 999px;
    background: var(--surface);
    border: 1px solid var(--border);
    box-shadow: var(--shadow-card);
  }

  /* A long title and four buttons beside each other, on the smallest phones. */
  @media (max-width: 359px) {
    h1 {
      font-size: 1.2rem;
    }
  }

  ${WIDE} {
    h1 {
      font-size: 2rem;
      letter-spacing: -0.025em;
    }
  }
`;

export const StyledSettings = styled.div`
  padding: 0.75rem 1.25rem calc(1.75rem + env(safe-area-inset-bottom));
  display: grid;
  /* Never wider than the screen, whatever is in it. */
  grid-template-columns: minmax(0, 1fr);
  gap: 1.125rem;

  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid var(--border);
  }
  /* It belongs to the choice above it. */
  > p {
    margin-top: -0.625rem;
  }

  ${WIDE} {
    padding: 1.25rem 1.5rem 2rem;
    gap: 1.25rem;
  }
`;

// A sticker of each colour, to see what the signs look like. The second row has those that
// only the Megaminx has.
export const StyledSignSample = styled.div`
  display: grid;
  grid-template-columns: repeat(6, auto);
  justify-content: center;
  gap: 0.5rem;
  margin-top: -0.375rem;
  padding: 0.625rem;
  border-radius: var(--radius-md);
  background: var(--surface-subtle);
  border: 1px solid var(--border);

  span {
    width: 1.875rem;
    height: 1.875rem;
    border: 1px solid var(--border-strong);
    border-radius: 0.4rem;
  }
`;

// A row with a puzzle, its name and how much of it is done.
export const StyledPuzzleHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.125rem 1.25rem;

  > div {
    flex: 1;
    min-width: 0;
  }

  .MuiLinearProgress-root {
    margin-top: 0.625rem;
  }
`;

// The same in a row that opens, or in a button of a list.
export const StyledPuzzleTitle = styled.span`
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-inline-end: 0.5rem;

  > span {
    flex: 1;
    min-width: 0;
    display: grid;
    gap: 0.125rem;
  }
  .MuiLinearProgress-root {
    margin-top: 0.375rem;
  }
`;

// How much of each level is done.
export const StyledLevels = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0.875rem 1.25rem 1.25rem;
  display: grid;
  gap: 1rem;
`;

// Above the cards of another way to solve.
export const StyledPartHeader = styled.div`
  padding: 1.25rem 0.25rem 0;
`;

// The level and the lesson to go on with.
export const StyledCurrentLesson = styled.div`
  border-top: 1px solid var(--border);

  > div {
    padding: 0.875rem 1.25rem 0;
  }
  > ol {
    max-width: none;
    padding: 0.625rem 1.25rem 1.125rem;
  }
`;

export const StyledPuzzleIcon = styled.svg`
  flex: none;
  width: 2.75rem;
  height: 2.75rem;
`;

export const StyledLicense = styled.details`
  margin-top: 0.5rem;

  summary {
    padding: 0.625rem 0;
    cursor: pointer;
    font-weight: 500;
    color: var(--accent);
  }

  h3 {
    margin: 0 0 0.5rem;
    font-size: 0.9rem;
  }
  p + h3 {
    margin-top: 1.25rem;
  }
  p {
    margin: 0 0 0.75rem;
    overflow-wrap: anywhere;
    font-size: 0.8rem;
    opacity: 0.8;
  }
`;

export const StyledRealName = styled.span`
  display: inline-block;
  margin: 0.125rem 0;
  padding: 0 0.5rem;
  border: 1px solid var(--accent-border);
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.5;
`;

// The last seven days, in one row.
export const StyledDays = styled.div`
  margin-top: 1.125rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border);
  text-align: center;

  ol {
    list-style: none;
    margin: 0.625rem 0 0;
    padding: 0;
    display: flex;
    justify-content: center;
    gap: min(0.5rem, 1.5vw);
  }
  li {
    flex: 0 1 2.125rem;
    min-width: 0;
  }
  span {
    display: grid;
    place-items: center;
    width: 100%;
    aspect-ratio: 1;
    box-sizing: border-box;
    border-radius: 50%;
    background: var(--surface-subtle);
    border: 1px solid var(--border);
    color: var(--text-muted);
    font-size: 0.8rem;
    font-weight: 600;
  }
  [data-done="true"] span {
    background: var(--good-strong);
    border-color: transparent;
    color: #ffffff;
  }
  [aria-current] span {
    border: 2px solid var(--accent);
    color: var(--text);
  }
  [data-done="true"][aria-current] span {
    color: #ffffff;
  }
  svg {
    font-size: 1.1rem;
  }
`;
