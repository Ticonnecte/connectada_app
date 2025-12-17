import styled, { css } from "styled-components/native";
import { RFValue } from "react-native-responsive-fontsize";

export const Container = styled.View`
   flex-direction: column;
   justify-content: center;
   align-items: center;
   width: 70px;
`;
export const Label = styled.Text<{
   color: "INPUT_LABEL_WHITE" | "INPUT_LABEL_BLACK";
}>`
   color: ${({ theme, color }) => theme.COLORS[color]};
   font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
   font-size: ${RFValue(14)}px;
   margin-bottom: -8px;
`;
