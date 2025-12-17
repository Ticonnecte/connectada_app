import { Platform } from "react-native"
import { RectButton } from "react-native-gesture-handler"
import { RFValue } from "react-native-responsive-fontsize"
import styled, { css } from "styled-components/native"

export const Container = styled.View`
  position: relative;
  flex-direction: row;
  padding: 0px 16px;
  padding-top: 24px;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 55px;
  /* background-color: ${({ theme }) => theme.COLORS.PRIMARY_DARK}; */
`

export const BackButton = styled(RectButton)`
  ${({ enabled }) => {
    if (!enabled)
      return css`
        opacity: 0.3;
      `
  }}
  position: absolute;
  top: 18px;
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
