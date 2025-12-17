import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

export const Container = styled.ScrollView.attrs({ contentContainerStyle: { gap: 20 } })`
  padding: 0 10px;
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
