import styled from "@emotion/styled";

export const StyledSetupSteps = styled.ol`
  width: 100%;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
  text-align: center;

  li {
    padding: 0.375rem 0.25rem;
    border-bottom: 3px solid transparent;
    color: var(--text-muted);
  }
  li[aria-current] {
    border-bottom-color: var(--accent);
    color: var(--text);
    font-weight: 700;
  }
  .MuiButton-root {
    min-height: 2.75rem;
    min-width: 7rem;
  }
`;
