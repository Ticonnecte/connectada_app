import { Animated } from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import styled from "styled-components/native";

export const logoLarge = styled(Animated.Image)`
   width: ${RFValue(200)}px;
   height: ${RFValue(60)}px;
`;
