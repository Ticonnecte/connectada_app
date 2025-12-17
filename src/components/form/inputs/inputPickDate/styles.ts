import { TextInput, ViewProps } from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import { css } from "styled-components";
import styled from "styled-components/native";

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
   margin-left: 2px;
   margin-bottom: 2px;
`;

export const Container = styled.View`
   flex: 1;
   /* z-index: -1; */
`;
export const Body = styled.View<IBodyProps>`
   width: 100%;
   flex-direction: row;
   height: ${RFValue(45)}px;
   align-items: center;
   border-radius: ${RFValue(5)}px;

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

export const InputDate = styled.Pressable`
   flex: 1;
   height: 100%;
   margin-left: -${RFValue(34)}px;
   align-items: center;
   justify-content: center;
   position: relative;
   border-top-right-radius: ${RFValue(5)}px;
   border-bottom-right-radius: ${RFValue(5)}px;
   border-top-right-radius: ${RFValue(5)}px;
   padding: 0 ${RFValue(10)}px;
`;
export const InputDateText = styled.Text`
   font-size: ${RFValue(16)}px;

   color: ${({ theme }) => theme.COLORS.GRAY3};
   font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};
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
