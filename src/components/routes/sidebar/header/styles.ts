import { RFValue } from "react-native-responsive-fontsize"
import styled from "styled-components/native"

export const Container = styled.View`
  position: relative;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 55px;
  background-color: ${({ theme }) => theme.COLORS.PRIMARY_DARK};
`
export const HeaderIMG = styled.Image.attrs({ resizeMode: "contain" })`
  height: 50px;
`

export const MenuButton = styled.TouchableOpacity`
  position: absolute;
  top: 12px;
  left: 16px;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  padding: 4px;
  border-radius: 12px;
`
export const Title = styled.Text`
  color: ${({ theme }) => theme.COLORS.PRIMARY_DARK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_BOLD};
  text-align: center;
  line-height: 26px;
  font-size: ${RFValue(18)}px;
  width: 85%;
`
