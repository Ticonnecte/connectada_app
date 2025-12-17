import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

export const Container = styled.View`
  height: 90%;
  margin-top: 40px;
  padding: 0 16px;
  gap: 20px;
`
export const TitleBlack = styled.Text`
  font-size: ${RFValue(15)}px;
  color: ${({ theme }) => theme.COLORS.BLACK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`

export const FooterContainer = styled.View`
  height: 10%;
  justify-content: flex-end;
  gap: 8px;
`
