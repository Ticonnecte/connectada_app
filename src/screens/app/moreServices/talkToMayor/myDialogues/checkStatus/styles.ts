import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

export const Container = styled.View`
  flex-direction: column;
  margin-top: 40px;
  padding: 0 10px;
  gap: 20px;
`

export const TitleContainer = styled.View`
  justify-content: center;
  align-items: center;
  margin-top: -30px;
`

export const Title = styled.Text`
  font-size: ${RFValue(15)}px;
  color: ${({ theme }) => theme.COLORS.GRAY_DARK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`
