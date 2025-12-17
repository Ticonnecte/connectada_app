import styled, { css } from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

export const Container = styled.View`
  flex-direction: row;
  justify-content: center;
  align-items: center;
  width: 100%;
`
export const Label = styled.Text`
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
  font-size: ${RFValue(14)}px;
  margin-bottom: -8px;
`
