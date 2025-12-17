import styled, { css } from "styled-components/native";

import { TextInput, ViewProps } from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import { Ionicons } from "@expo/vector-icons";

interface IBodyProps extends ViewProps {
   hasError: boolean;
   isFocused: boolean;
   isFilled?: boolean;
}

export const Label = styled.Text<{
   color: "INPUT_LABEL_WHITE" | "INPUT_LABEL_BLACK";
}>`
   color: ${({ theme, color }) => theme.COLORS[color]};
   font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
   font-size: ${RFValue(16)}px;
`;

export const Container = styled.View`
   width: 100%;
   /* z-index: -1; */
`;
export const Body = styled.TouchableOpacity`
   width: ${RFValue(80)}px;
   height: ${RFValue(80)}px;
   margin: 0px auto;
   margin-top: 8px;

   border-radius: ${RFValue(5)}px;
   border: 2px dashed black;

   background-color: ${({ theme }) => theme.COLORS.INPUT};
`;

export const ImagePreview = styled.ImageBackground`
   flex: 1;
   align-items: center;
   justify-content: center;
`;
export const PlacholderPreview = styled.ImageBackground`
   flex: 1;
   align-items: center;
   justify-content: center;
`;
export const IconPlus = styled(Ionicons)``;

export const ErrorContainer = styled.View`
   width: 85%;
   height: ${RFValue(16)}px;
`;
export const ErrorText = styled.Text`
   font-family: ${({ theme }) => theme.FONTS.MAIN_LIGHT};
   font-size: ${RFValue(10)}px;

   color: ${({ theme }) => theme.COLORS.RED};
`;
