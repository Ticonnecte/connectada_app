// styles.ts
import styled from "styled-components/native";

export const TabBar = styled.View`
  flex-direction: row;
  border-bottom-width: 1px;
  border-color: #ddd;
`;

export const TabItem = styled.TouchableOpacity<{ active: boolean }>`
  flex: 1;
  padding: 12px 0 6px;
  align-items: center;
  border-bottom-width: 2px;
  border-color: ${({ theme, active }) => (active ? theme.COLORS.PRIMARY_MAIN : "transparent")};
`;

export const TabContent = styled.View`
  flex: 1;
`;
