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
  color: ${({ theme }) => theme.COLORS.GRAY_DARK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`

const InputTextArea = styled.TextInput`
  border: 1px solid grey;
  border-radius: 6px;
  text-align-vertical: top;
  padding: 10px;
  font-size: ${RFValue(16)}px;
  color: ${({ theme }) => theme.COLORS.INPUT_TEXT};
  font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};
  width: 100%;
`
const ErrorContainer = styled.View`
  width: 99%;
  margin-top: -20px;
`
const ErrorText = styled.Text`
  font-family: ${({ theme }) => theme.FONTS.MAIN_LIGHT};
  font-size: ${RFValue(10)}px;

  color: ${({ theme }) => theme.COLORS.INPUT_BODY_BORDER_ERROR};
`

export { Container, InputTextArea, Title, ErrorContainer, ErrorText }
