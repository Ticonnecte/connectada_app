import styled, { css } from "styled-components/native"

import { RFValue } from "react-native-responsive-fontsize"
import { Ionicons } from "@expo/vector-icons"

export const Body = styled.TouchableOpacity`
  width: ${RFValue(80)}px;
  height: ${RFValue(80)}px;
  margin: 0px auto;
  margin-top: 8px;

  border-radius: ${RFValue(5)}px;
  border: 2px dashed black;

  background-color: ${({ theme }) => theme.COLORS.INPUT};
`

export const ImagePreview = styled.ImageBackground`
  flex: 1;
  align-items: center;
  justify-content: center;
`
export const PlacholderPreview = styled.ImageBackground`
  flex: 1;
  align-items: center;
  justify-content: center;
`
export const IconPlus = styled(Ionicons)``
