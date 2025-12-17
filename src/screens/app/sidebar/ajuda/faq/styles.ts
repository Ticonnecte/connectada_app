import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

const Container = styled.View`
  margin-top: 20px;
  padding: 0 10px;
  gap: 20px;
`

const Title = styled.Text`
  margin-bottom: 20px;
  text-align: center;
  justify-content: center;
  font-size: ${RFValue(16)}px;
  color: ${({ theme }) => theme.COLORS.BLACK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`

export { Container, Title }
