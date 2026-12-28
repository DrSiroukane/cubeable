import styled from "@emotion/styled";
import { LOW } from "../../ui/Screen.styles";
import { BESIDE } from "../../ui/wide";

// All the sides as they are around the front, to go from one to another.
export const StyledSides = styled.div`
  grid-area: net;
  height: clamp(4.5rem, 16vh, 10rem);

  @media (max-height: 700px) {
    height: 13vh;
  }

  ${BESIDE} {
    height: clamp(8rem, 28vh, 17rem);
  }
  ${LOW} {
    height: 20vh;
  }

  svg {
    display: block;
    height: 100%;
    margin: 0 auto;
  }
  g {
    cursor: pointer;
  }
  polygon {
    stroke: var(--line);
    stroke-width: calc(0.04 * var(--line-scale, 1));
    stroke-linejoin: round;
  }
  polygon[data-frame] {
    fill: transparent;
    stroke: transparent;
    stroke-width: calc(0.16 * var(--line-scale, 1));
  }
  g[data-current="true"] polygon[data-frame] {
    stroke: var(--accent);
  }
  g[role="button"] {
    outline: none;
  }
  g[role="button"]:focus-visible polygon[data-frame] {
    stroke: #00e5ff;
  }
  polygon[data-wrong="true"] {
    stroke: #ff3df2;
    stroke-width: calc(0.2 * var(--line-scale, 1));
  }
`;

// One side, and maybe a button beside it.
export const StyledBigRow = styled.div`
  grid-area: side;
  align-self: center;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 0.25rem;

  > div {
    grid-area: 1 / 2;
  }
  > div:only-child {
    grid-column: 1 / -1;
  }
  > button {
    grid-column: 3;
    justify-self: center;
    min-width: 0;
    flex-direction: column;
    font-size: 0.8125rem;
    line-height: 1.25;
  }
`;

// Big enough to tap each sticker.
export const StyledBigSide = styled.div`
  svg {
    display: block;
    width: min(100%, 36vh, 26rem);
    margin: 0 auto;
    touch-action: manipulation;
  }
  @media (max-height: 700px) {
    svg {
      width: min(100%, 32vh);
    }
  }
  ${BESIDE} {
    svg {
      width: min(100%, 60vh, 32rem);
    }
  }
  ${LOW} {
    svg {
      width: min(100%, 46vh);
    }
  }

  &[data-turns="true"] svg {
    width: min(48vw, 25vh, 22rem);

    ${BESIDE} {
      width: min(34vw, 50vh, 26rem);
    }
    ${LOW} {
      width: min(28vw, 46vh);
    }
  }

  /* Below the 3D puzzle and a question, where there is less room. */
  &[data-small="true"] svg {
    width: clamp(9.25rem, 21vh, 15.5rem);

    ${BESIDE} {
      width: min(100%, 40vh, 22rem);
    }
    ${LOW} {
      width: 34vh;
    }
  }

  polygon {
    stroke-linejoin: round;
  }
  polygon[data-body] {
    fill: #282828;
    stroke: #282828;
    stroke-width: calc(0.16 * var(--line-scale, 1));
  }
  g[role="button"] {
    cursor: pointer;
    outline: none;
  }
  g[role="button"] polygon {
    stroke: var(--line);
    stroke-width: calc(0.03 * var(--line-scale, 1));
  }
  g[data-empty="true"] polygon {
    stroke: #9aa0a8;
    stroke-width: calc(0.03 * var(--line-scale, 1));
    stroke-dasharray: calc(0.08 * var(--line-scale, 1))
      calc(0.06 * var(--line-scale, 1));
  }
  g[data-wrong="true"] polygon {
    stroke: #ff3df2;
    stroke-width: calc(0.08 * var(--line-scale, 1));
    stroke-dasharray: none;
  }
  g[aria-pressed="true"] polygon,
  g[role="button"]:focus-visible polygon {
    stroke: #00e5ff;
    stroke-width: calc(0.07 * var(--line-scale, 1));
    stroke-dasharray: none;
  }
`;
