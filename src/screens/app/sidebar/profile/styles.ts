import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

export const Container = styled.View`
  padding: 0 10px;
`

export const Title = styled.Text`
  text-align: center;
  justify-content: center;
  font-size: ${RFValue(16)}px;
  color: ${({ theme }) => theme.COLORS.BLACK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`

export const Label = styled.Text`
  font-size: ${RFValue(14)}px;
  color: ${({ theme }) => theme.COLORS.GRAY_DARK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`

export const InputLimiter = styled.View`
  width: 40%;
`

export const View = styled.View`
  width: 100%;
`
