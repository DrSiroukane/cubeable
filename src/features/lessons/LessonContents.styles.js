import styled from "@emotion/styled";

export const StyledContents = styled.nav`
  grid-area: contents;
  box-sizing: border-box;
  min-height: 0;
  padding: 1rem 0.75rem;
  background: var(--surface);
  border-inline-end: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  > h2 {
    padding: 0 0.5rem;
    font-size: 0.95rem;
    letter-spacing: -0.01em;
  }
  > ol {
    flex: 1;
    align-content: start;
    min-height: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
  }
  > [data-keys-help] {
    padding: 0.75rem 0.5rem 0;
    border-top: 1px solid var(--border);
  }
  ol {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 0.125rem;
  }
  /* The steps are below their lesson. */
  ol ol {
    margin: 0.125rem 0 0.5rem;
    padding-inline-start: 0.75rem;
  }

  button {
    display: flex;
    align-items: center;
    gap: 0.625rem;
    width: 100%;
    min-height: 2.5rem;
    padding: 0.375rem 0.5rem;
    border: 1px solid transparent;
    border-radius: var(--radius-sm);
    background: none;
    color: inherit;
    font: inherit;
    font-size: 0.9rem;
    line-height: 1.3;
    text-align: start;
    cursor: pointer;
    transition:
      background-color var(--transition-fast),
      border-color var(--transition-fast);
  }
  button:hover {
    background: var(--surface-subtle);
  }
  button:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: -2px;
  }
  button[aria-current] {
    background: var(--accent-soft);
    border-color: var(--accent-border);
    color: var(--accent);
    font-weight: 700;
  }
  [data-open="true"] > button {
    font-weight: 700;
  }

  [data-mark] {
    flex: none;
    display: grid;
    place-items: center;
    width: 1.5rem;
    height: 1.5rem;
    border-radius: 50%;
    background: var(--soft);
    color: var(--text-muted);
    font-size: 0.78rem;
    font-weight: 600;
    font-variant-numeric: tabular-nums;

    svg {
      font-size: 1rem;
    }
  }
  button[aria-current] [data-mark]:not([data-done="true"]) {
    background: var(--accent-strong);
    color: #ffffff;
  }
  [data-done="true"] {
    background: var(--good-strong);
    color: #ffffff;
  }
`;
