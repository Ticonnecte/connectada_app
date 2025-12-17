import { RectButton } from "react-native-gesture-handler";
import { RFValue } from "react-native-responsive-fontsize";
import styled, { css } from "styled-components/native";
import Feather from "@expo/vector-icons/Feather";
import theme from "@/styles/theme";
interface IButtonProps {
   IsSelected: boolean;
}

export const Button = styled(RectButton)<IButtonProps>`
   justify-content: center;
   align-items: center;
   padding: 12px 16px;
   border-radius: 16px;
   min-width: 65px;
   background-color: ${theme.COLORS.INPUT};
   ${({ IsSelected, theme }) => {
      if (IsSelected) return css``;

      return css`
         opacity: 0.7;
      `;
   }};
`;

export const Label = styled.Text`
   font-size: ${RFValue(16)}px;
   color: ${({ theme }) => theme.COLORS.BLACK};
   font-family: ${({ theme }) => theme.FONTS.MAIN_BOLD};
`;
