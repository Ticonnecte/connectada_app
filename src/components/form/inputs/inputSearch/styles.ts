import { MaterialIcons } from "@expo/vector-icons";
import { TextInput } from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import styled, { css } from "styled-components/native";

export const Container = styled.View`
   flex-direction: row;
   padding: ${RFValue(8)}px ${RFValue(16)}px;

   align-items: center;
   background-color: ${({ theme }) => theme.COLORS.INPUT};

   min-height: 56px;
   max-height: 56px;

   border-radius: 10px;
   border-width: 2px;
   border-color: rgba(189, 189, 189, 0.26);

   width: 100%;
`;

export const IconInput = styled(MaterialIcons).attrs(({ theme }) => ({
   size: 32,
   color: theme.COLORS.BLUE,
}))``;

export const Input = styled(TextInput).attrs(({ theme }) => ({
   placeholderTextColor: theme.COLORS.GRAY4,
   cursorColor: theme.COLORS.BLUE,
}))`
   flex: 1;

   padding: ${RFValue(4)}px ${RFValue(6)}px;

   font-size: ${RFValue(14)}px;
   ${({ theme }) => css`
      font-family: ${theme.FONTS.MAIN_MEDIUM};
      background-color: ${theme.COLORS.INPUT};
      color: ${theme.COLORS.GRAY};
   `}
`;
