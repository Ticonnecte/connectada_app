import styled, { css } from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"
import { IFullScreenProps } from "@/components/fullscreen"

export const Container = styled.View`
  flex: 1;

  justify-content: center;
  align-items: center;
`

export const TextDescription = styled.Text`
  color: ${({ theme }) => theme.COLORS.BLACK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
  font-size: ${RFValue(16)}px;
`
