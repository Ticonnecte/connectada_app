import { Platform } from "react-native"
import { RectButton } from "react-native-gesture-handler"
import { RFValue } from "react-native-responsive-fontsize"
import styled, { css } from "styled-components/native"

export const HomeContainer = styled.View`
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

export const Container = styled.View`
  position: relative;
  flex-direction: row;
  padding: 0px 16px;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 55px;
  background-color: ${({ theme }) => theme.COLORS.PRIMARY_DARK};
`

export const BackButton = styled.TouchableOpacity`
  ${({ disabled }) => {
    if (disabled)
      return css`
        opacity: 0.3;
      `
  }}
  position: absolute;
  left: 16px;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
`
export const Title = styled.Text`
  margin-top: 4px;
  color: ${({ theme }) => theme.COLORS.WHITE};
  font-family: ${({ theme }) => theme.FONTS.MAIN_BOLD};
  text-align: center;
  font-size: ${RFValue(16)}px;
  width: 75%;
`
