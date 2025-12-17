import { View, Text, TextInput } from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import styled from "styled-components/native";

export const OTPContainer = styled(View)`
   flex: 1;
   margin-top: 20px;
`;

export const OTPBody = styled(View)`
   flex-direction: row;
   justify-content: space-between;
   align-items: center;
   margin-top: 20px;
`;

export const OTPInput = styled(TextInput)`
   width: ${RFValue(40)}px;
   height: 50px;
   border-radius: 10px;
   background-color: #b9b9c8;
   text-align: center;
   font-size: 18px;
   margin: 0 5px;
`;

export const OTPLabel = styled(Text)`
   font-size: ${RFValue(20)}px;
   color: ${({ theme }) => theme.COLORS.INPUT};
   font-family: ${({ theme }) => theme.FONTS.MAIN_BOLD};
   margin-bottom: 10px;
   text-align: center;
`;

export const ResendText = styled(Text)`
   font-size: ${RFValue(14)}px;
   color: ${({ theme }) => theme.COLORS.INPUT};
   margin-top: 10px;
   text-decoration: underline;
   text-align: center;
`;

export const TimerText = styled(Text)`
   font-size: ${RFValue(18)}px;
   font-weight: bold;
   text-align: center;
   margin-bottom: 10px;
   color: white;
`;
