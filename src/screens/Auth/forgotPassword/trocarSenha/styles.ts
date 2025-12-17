import { RFValue } from "react-native-responsive-fontsize"
import styled from "styled-components/native"
export const Title = styled.Text`
  font-size: ${RFValue(12)}px;
  margin-top: ${RFValue(10)}px;

  color: ${({ theme }) => theme.COLORS.BLACK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`
export const DescriptionGray = styled.Text`
  margin-top: ${RFValue(10)}px;
  font-size: ${RFValue(10)}px;
  margin-bottom: ${RFValue(10)}px;
  color: ${({ theme }) => theme.COLORS.GRAY_DARK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_LIGHT};
`
export const DescriptionBlack = styled.Text`
  margin-top: ${RFValue(10)}px;
  font-size: ${RFValue(10)}px;
  margin-bottom: ${RFValue(10)}px;
  color: ${({ theme }) => theme.COLORS.BLACK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_LIGHT};
`

export const TextContainer = styled.View`
  gap: 12px;
`
