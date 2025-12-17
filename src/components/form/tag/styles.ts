import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

const Container = styled.TouchableOpacity.attrs({ activeOpacity: 0.5 })`
  flex-direction: row;
  gap: 8px;
  align-items: center;
  justify-content: center;
  background-color: #eaeaea;
  padding: 6px 10px;
  border-radius: 50px;
`

const Text = styled.Text`
  text-align: center;
  justify-content: center;
  font-size: ${RFValue(12)}px;
  color: ${({ theme }) => theme.COLORS.BLACK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};
`

const IconContainer = styled.View`
  background-color: #c5c5c5;
  border-radius: 50px;
`

export const TagStyles = { Container, Text, IconContainer }
