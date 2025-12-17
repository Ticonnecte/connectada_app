import styled, { css } from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"
import { Button, TouchableOpacity } from "react-native"
import { RectButton } from "react-native-gesture-handler"
export interface ContainerProps {
  isLoading: Boolean
  isDisabled: Boolean
}
export const Container = styled(TouchableOpacity)<ContainerProps>`
  width: 100%;
  height: 45px;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
  ${({ isDisabled, isLoading }) => {
    if (isDisabled)
      return css`
        opacity: 0.3;
      `

    if (isLoading)
      return css`
        opacity: 0.8;
      `
  }};
`

export const Content = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: center;
`

export const Title = styled.Text`
  font-size: ${RFValue(16)}px;
  font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};
`
