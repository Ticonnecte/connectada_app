import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"
import { shadowTemplateThree } from "@/utils/styles"

const Container = styled.View`
  margin-bottom: ${RFValue(20)}px;
`

const ButtonContainer = styled.View`
  flex-direction: row;
  justify-content: space-between;
`

const Button = styled.TouchableOpacity.attrs({ activeOpacity: 0.5 })`
  flex-direction: column;
  width: 48%;
  height: 220px;
  padding: 10px;
  border-radius: 10px;
  background-color: #eaeaea;
  ${shadowTemplateThree}
`

const ButtonIMG = styled.Image`
  width: fit-content;
  height: 130px;
`

const ButtonTitle = styled.Text`
  margin-top: ${RFValue(6)}px;
  font-size: ${RFValue(10)}px;
  color: ${({ theme }) => theme.COLORS.BLACK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`

const ButtonDesc = styled.Text`
  justify-content: center;
  font-size: ${RFValue(9)}px;
  color: ${({ theme }) => theme.COLORS.GRAY_DARK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_REGULAR};
`

export const MyCityStyles = {
  Container,

  ButtonContainer,
  Button,
  ButtonDesc,
  ButtonTitle,
  ButtonIMG,
}
