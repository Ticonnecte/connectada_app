import { RFValue } from "react-native-responsive-fontsize"
import styled from "styled-components/native"

const TitleContainer = styled.View`
  gap: 8px;
  flex-direction: row;
  align-items: center;
  margin-bottom: ${RFValue(20)}px;
`
const Title = styled.Text`
  margin-top: 6px;
  font-size: ${RFValue(12)}px;
  color: ${({ theme }) => theme.COLORS.BLACK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`

export const HomeComponentsStyles = { TitleContainer, Title }
