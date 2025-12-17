import styled, { css } from "styled-components/native";

import { TouchableOpacity } from "react-native";

import { RFValue } from "react-native-responsive-fontsize";

export const CheckboxContainer = styled(TouchableOpacity)`
   flex-direction: row;
   align-items: center;
   gap: 2px;
   max-width: 100%;
`;

export const CheckboxSquare = styled.View<{
   checked: boolean;
   color: string;
}>`
   width: 24px;
   height: 24px;
   border-radius: 4px;
   border-width: 2px;
   border-color: ${(props) => props.color};
   justify-content: center;
   align-items: center;
   margin-right: 8px;
   background-color: ${(props) =>
      props.checked ? props.color : "transparent"};
`;

export const Label = styled.Text<{
   color: string;
}>`
   font-size: ${RFValue(16)}px;
   color: ${(props) => props.color};
   flex-shrink: 1;
`;
