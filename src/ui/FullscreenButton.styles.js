import styled from "@emotion/styled";

export const StyledFullscreenIcon = styled.button`
  color: var(--text);
  opacity: 0.78;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: transparent;
  transition:
    background-color var(--transition-fast),
    opacity var(--transition-fast);

  &:hover {
    opacity: 1;
    background: var(--soft);
  }

  &:focus-visible {
    opacity: 1;
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
`;
