import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

const GreetingContainer = styled.View`
  flex-direction: column;
  margin-bottom: ${RFValue(20)}px;
`

const GreetingText = styled.Text`
  font-size: ${RFValue(18)}px;
  color: ${({ theme }) => theme.COLORS.PRIMARY_DARK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_REGULAR};
`

const StrongGreetingText = styled.Text`
  font-size: ${RFValue(18)}px;
  color: ${({ theme }) => theme.COLORS.PRIMARY_DARK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`

const GreetingDescriptionContainer = styled.View`
  flex-direction: row;
  gap: 8px;
`
const GreetingDescriptionText = styled.Text`
  font-size: ${RFValue(12)}px;
  color: #104490;
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`

export const GreetingStyles = { GreetingContainer, GreetingText, StrongGreetingText, GreetingDescriptionContainer, GreetingDescriptionText }
