import styled, { css } from "styled-components/native";

import { TextInput, ViewProps } from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import { shadowTemplate } from "@/utils/styles";

interface IBodyProps extends ViewProps {
   hasError: boolean;
   isFocused: boolean;
   isFilled?: boolean;
}

interface ITextContainerProps extends ViewProps {
   hasError: boolean;
   isFocused: boolean;
   isFilled?: boolean;
}

export const Label = styled.Text<{
   color: "INPUT_LABEL_WHITE" | "INPUT_LABEL_BLACK";
}>`
   color: ${({ theme, color }) => theme.COLORS[color]};
   font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};
   font-size: ${RFValue(15)}px;
   margin-bottom: 2px;
`;

export const Body = styled.View<IBodyProps>`
   width: 100%;
   flex-direction: row;
   height: ${RFValue(45)}px;
   align-items: center;
   border-radius: ${RFValue(5)}px;
   position: relative;

   background-color: ${({ theme }) => theme.COLORS.INPUT};

   border-bottom-width: ${RFValue(2)}px;
   border-bottom-color: ${({ theme }) => theme.COLORS.GRAY};
   ${({ isFocused, isFilled }) =>
      (isFocused || isFilled) &&
      css`
         border-bottom-color: ${({ theme }) => theme.COLORS.SECONDARY};
      `}

   ${({ hasError }) =>
      hasError &&
      css`
         border-bottom-color: ${({ theme }) => theme.COLORS.RED};
      `}
`;

export const IconContainerRight = styled.View`
   padding-right: 4px;
   width: ${RFValue(34)}px;
   height: ${RFValue(50)}px;
   justify-content: center;
   align-items: center;
   background-color: transparent;
`;

export const IconContainerLeft = styled.View<IBodyProps>`
   padding-left: 4px;
   width: ${RFValue(34)}px;
   height: ${RFValue(50)}px;
   justify-content: center;
   align-items: center;
   background-color: transparent;
`;

export const ErrorContainer = styled.View`
   width: 99%;
`;
export const ErrorText = styled.Text`
   font-family: ${({ theme }) => theme.FONTS.MAIN_LIGHT};
   font-size: ${RFValue(10)}px;

   color: ${({ theme }) => theme.COLORS.RED};
`;
