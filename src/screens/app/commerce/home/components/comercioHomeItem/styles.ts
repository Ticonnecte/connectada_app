import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

const Container = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
`

const IconContainer = styled.View`
  flex-direction: row;
  padding: 12px;
  border-radius: 12px;
  background-color: ${({ theme }) => theme.COLORS.PRIMARY_DARK};
`

const ArrowContainer = styled.View`
  margin-left: auto;
`

const Title = styled.Text`
  margin-left: 10px;

  font-size: ${RFValue(14)}px;
  color: ${({ theme }) => theme.COLORS.BLACK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`

export const comercioHomeItemStyles = {
  Container,
  IconContainer,
  Title,
  ArrowContainer,
}
