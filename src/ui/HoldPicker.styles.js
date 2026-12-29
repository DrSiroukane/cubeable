import styled from "@emotion/styled";

export const StyledHoldPicker = styled.section`
  display: grid;
  gap: 0.625rem;

  h3 {
    margin: 0;
    font-size: 1rem;
    font-weight: 400;
  }
  p {
    margin: 0;
    font-size: 0.875rem;
    line-height: 1.5;
    color: var(--text-muted);
  }

  /* Where there is no room for the name beside the colours, it goes above them. */
  > div {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem 0.75rem;
    font-size: 0.95rem;
  }
  > div > span {
    flex: 0 0 4.5rem;
  }
  /* As wide in both rows, although the second one has fewer. */
  > div > div {
    flex: 1 1 11.5rem;
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 2.5rem));
    gap: 0.5rem;
  }

  button {
    aspect-ratio: 1;
    min-height: 0;
    padding: 0;
    overflow: hidden;
    border: 1px solid var(--border-strong);
    border-radius: 0.5rem;
    cursor: pointer;
  }
  button:focus-visible {
    outline: 3px solid var(--accent);
    outline-offset: 2px;
  }
  button[aria-pressed="true"] {
    box-shadow:
      0 0 0 2px var(--surface),
      0 0 0 5px var(--accent);
  }
`;
