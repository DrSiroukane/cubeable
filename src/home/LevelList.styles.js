import styled from "@emotion/styled";

export const StyledLevelList = styled.div`
  border-top: 1px solid var(--border);
  display: grid;
  grid-template-columns: 19rem minmax(0, 1fr);

  > ul {
    list-style: none;
    margin: 0;
    padding: 0.75rem;
    border-inline-end: 1px solid var(--border);
    display: grid;
    align-content: start;
    gap: 0.25rem;
  }
  /* It stays in view beside a long list. */
  > section {
    position: sticky;
    top: 1rem;
    align-self: start;
    padding: 0.75rem;
  }
`;

export const StyledLevelButton = styled.button`
  display: grid;
  gap: 0.25rem;
  width: 100%;
  padding: 0.625rem 0.75rem;
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  background: none;
  color: inherit;
  font: inherit;
  text-align: start;
  cursor: pointer;
  transition:
    background-color var(--transition-fast),
    border-color var(--transition-fast);

  &:hover {
    background: var(--surface-subtle);
  }
  &[aria-pressed="true"] {
    background: var(--accent-soft);
    border-color: var(--accent-border);
  }
  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }

  > .MuiTypography-root + span {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.25rem 0.5rem;
  }
`;
