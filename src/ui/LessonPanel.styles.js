import styled from "@emotion/styled";
import { PART_COLOURS } from "./MovePlayer.styles";
import { NARROW } from "./Screen.styles";

// The same colours as in the row of moves.
export const StyledPartOfText = styled.span`
  &[data-colour] {
    ${PART_COLOURS}
    color: var(--part);
  }
`;

// The letter of a sticker looks like the one on the cube, and not like a move.
export const StyledLetter = styled.b`
  display: inline-grid;
  place-items: center;
  box-sizing: border-box;
  width: 1.55em;
  height: 1.55em;
  border: 1px solid var(--border-strong);
  border-radius: 50%;
  background: #16202c;
  color: #ffffff;
  font-size: 0.9em;
  line-height: 1;
`;

export const StyledLetterAndSign = styled.span`
  white-space: nowrap;
`;

export const StyledLessonText = styled.div`
  line-height: 1.5;

  p {
    margin: 0 0 0.5rem;
  }

  p:last-of-type {
    margin-bottom: 0;
  }

  strong {
    color: var(--text);
    font-weight: 700;
    text-decoration: underline;
    text-decoration-color: var(--accent);
    text-decoration-thickness: 2px;
    text-underline-offset: 0.2em;
  }

  /* Lighter than on the cube, to be easy to read. */
  [data-colour="white"] {
    color: #fff;
  }
  [data-colour="yellow"] {
    color: #ffeb3b;
  }
  [data-colour="green"] {
    color: #4cd06a;
  }
  [data-colour="blue"] {
    color: #6ea8ff;
  }
  [data-colour="orange"] {
    color: #ffa033;
  }
  [data-colour="red"] {
    color: #ff6b5e;
  }
  /* Only a Megaminx has these. */
  [data-colour="lightGreen"] {
    color: #9bea5e;
  }
  [data-colour="lightBlue"] {
    color: #7fd4ff;
  }
  [data-colour="pink"] {
    color: #ff9fd2;
  }
  [data-colour="cream"] {
    color: #f6dfa4;
  }
  [data-colour="purple"] {
    color: #c08cf5;
  }

  /* The same as in src/ui/signs/shapes.js. A screen reader already says the colour. */
  [data-signs="true"] & {
    [data-colour="white"]::before {
      content: "○\\00a0" / "";
    }
    [data-colour="yellow"]::before {
      content: "●\\00a0" / "";
    }
    [data-colour="green"]::before {
      content: "▲\\00a0" / "";
    }
    [data-colour="blue"]::before {
      content: "■\\00a0" / "";
    }
    [data-colour="orange"]::before {
      content: "✚\\00a0" / "";
    }
    [data-colour="red"]::before {
      content: "★\\00a0" / "";
    }
    [data-colour="lightGreen"]::before {
      content: "♦\\00a0" / "";
    }
    [data-colour="lightBlue"]::before {
      content: "∨\\00a0" / "";
    }
    [data-colour="pink"]::before {
      content: "♥\\00a0" / "";
    }
    [data-colour="cream"]::before {
      content: "☾\\00a0" / "";
    }
    [data-colour="purple"]::before {
      content: "►◄\\00a0" / "";
    }
  }

  /* On a light background, they look like the stickers. */
  [data-theme="light"] & [data-colour]:where(:not(code *)) {
    padding: 0.02em 0.3em;
    border-radius: 0.3em;
    color: #ffffff;
    font-weight: 500;
  }
  [data-theme="light"] & [data-colour="white"] {
    background: #ffffff;
    box-shadow: 0 0 0 1px var(--line);
    color: #0f172a;
  }
  [data-theme="light"] & [data-colour="yellow"] {
    background: #ffe500;
    color: #0f172a;
  }
  [data-theme="light"] & [data-colour="green"] {
    background: #0a7d27;
  }
  [data-theme="light"] & [data-colour="blue"] {
    background: #1450d8;
  }
  [data-theme="light"] & [data-colour="orange"] {
    background: #ff9a1f;
    color: #0f172a;
  }
  [data-theme="light"] & [data-colour="red"] {
    background: #d01f1f;
  }
  [data-theme="light"] & [data-colour="lightGreen"] {
    background: #7be032;
    color: #0f172a;
  }
  [data-theme="light"] & [data-colour="lightBlue"] {
    background: #5fcbff;
    color: #0f172a;
  }
  [data-theme="light"] & [data-colour="pink"] {
    background: #ff8ac8;
    color: #0f172a;
  }
  [data-theme="light"] & [data-colour="cream"] {
    background: #f6dfa4;
    color: #0f172a;
  }
  [data-theme="light"] & [data-colour="purple"] {
    background: #8a2bd0;
  }

  code {
    background: var(--surface-subtle);
    /* Not a border, which would make the lines higher. */
    box-shadow: inset 0 0 0 1px var(--border);
    border-radius: 0.375rem;
    padding: 0.1rem 0.3rem;
    font-family: inherit;
    font-size: 1.05em;
    font-weight: 500;
    /* Only breaks if it is longer than a whole line. */
    display: inline-block;
    max-width: 100%;
    box-sizing: border-box;
  }
  code[data-is-long] {
    display: inline;
    box-decoration-break: clone;
    -webkit-box-decoration-break: clone;
  }
`;

// Keeps its height, so that the controls do not move from note to note.
export const StyledNote = styled.div`
  border-inline-start: 3px solid var(--accent);
  border-radius: var(--radius-md);
  background: var(--surface-subtle);
  padding: 0.5rem 0.875rem;
  min-height: 3rem;
  align-self: stretch;
  box-sizing: border-box;

  /* The words above it need the room. */
  ${NARROW} {
    padding: 0.25rem 0.75rem;
  }

  &[data-status="right"] {
    border-inline-start-color: var(--good);
    background: var(--good-soft);
  }
  &[data-status="wrong"] {
    border-inline-start-color: var(--bad);
    background: var(--bad-soft);
  }
`;

export const StyledStages = styled.ol`
  list-style: none;
  margin: 0.25rem 0 0;
  padding: 0.625rem 0.75rem;
  border-radius: var(--radius-md);
  background: var(--surface-subtle);
  border: 1px solid var(--border);
  display: grid;
  gap: 0.3rem;
  font-size: 0.925rem;

  li[data-done="true"] {
    color: var(--good);
    font-weight: 500;
  }

  li[data-done="false"] {
    opacity: 0.65;
  }
`;
