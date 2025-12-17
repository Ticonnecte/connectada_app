import { RFValue } from "react-native-responsive-fontsize"
import styled from "styled-components/native"

export const EnqueteFormContainer = styled.ScrollView.attrs({ contentContainerStyle: { gap: 20 } })`
  padding: 0 14px;
  width: 100%;
`

export const TitleContainer = styled.View`
  margin-bottom: 10px;
  justify-content: center;
  align-items: center;
`

export const TitleBlack = styled.Text`
  font-size: ${RFValue(16)}px;
  color: ${({ theme }) => theme.COLORS.BLACK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`

export const Title = styled.Text`
  font-size: ${RFValue(14)}px;
  color: ${({ theme }) => theme.COLORS.GRAY_DARK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`

export const Desc = styled.Text`
  margin-top: 6px;
  font-size: ${RFValue(12)}px;
  color: ${({ theme }) => theme.COLORS.GRAY_DARK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`
