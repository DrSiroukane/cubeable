import styled from "@emotion/styled";

export const StyledSettingsPanel = styled.div`
  margin: 0;
  padding: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
`;

export const StyledSettingsPanelHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 0.75rem 0.75rem 1.25rem;
`;

export const StyledSettingsPanelBody = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 1rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

export const StyledSettingsPanelFooter = styled.div`
  padding: 0.75rem 1.25rem calc(1rem + env(safe-area-inset-bottom));
  border-top: 1px solid var(--border);
`;
