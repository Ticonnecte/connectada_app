import { RectButton } from "react-native-gesture-handler";
import { RFValue } from "react-native-responsive-fontsize";
import styled, { css } from "styled-components/native";
import Feather from "@expo/vector-icons/Feather";
interface IButtonProps {
   IsSelected: boolean;
}

export const Container = styled.View`
   flex-direction: column;
   gap: 8px;
   align-items: center;
`;
export const Button = styled(RectButton)<IButtonProps>`
   justify-content: center;
   align-items: center;
   padding: 8px;
   border-radius: 16px;
   ${({ IsSelected, theme }) => {
      if (IsSelected)
         return css`
            background-color: ${theme.COLORS.BUTTON_PRIMARY_BACKGROUND};
         `;

      return css`
         background-color: ${theme.COLORS.WHITE};
      `;
   }};
`;
export const Icon = styled(Feather)<IButtonProps>`
   ${({ IsSelected, theme }) => {
      if (IsSelected)
         return css`
            color: ${theme.COLORS.WHITE};
         `;

      return css`
         color: ${theme.COLORS.BUTTON_ICON};
      `;
   }};

   flex-direction: column;
   size: 46px;
`;

export const Label = styled.Text`
   font-size: ${RFValue(16)}px;
   color: ${({ theme }) => theme.COLORS.WHITE};
   font-family: ${({ theme }) => theme.FONTS.MAIN_BOLD};
`;
