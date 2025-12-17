import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

export const Container = styled.ScrollView.attrs({ contentContainerStyle: { gap: 12 } })`
  margin-top: 20px;
  padding: 0 10px;
  gap: 20px;
`

export const Title = styled.Text`
  font-size: ${RFValue(14)}px;
  color: ${({ theme }) => theme.COLORS.GRAY_DARK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`
export const ContentContainer = styled.View`
  gap: 10px;
  margin-bottom: 20px;
`
