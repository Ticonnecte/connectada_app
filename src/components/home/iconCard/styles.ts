import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

const Container = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: space-between;
`
const Button = styled.TouchableOpacity.attrs({ activeOpacity: 0.5 })`
  width: 30%;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
`

const IMG = styled.View`
  width: 100%;
  aspect-ratio: 1;
  border-radius: 10px;
  background-color: #eaeaea;
  justify-content: center;
  align-items: center;
`

const Text = styled.Text`
  text-align: center;
  justify-content: center;
  font-size: ${RFValue(9)}px;
  color: ${({ theme }) => theme.COLORS.BLACK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
  height: 40px;
`

export const IconCardStyles = { Button, IMG, Text }
