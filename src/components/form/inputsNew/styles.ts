import { ViewProps } from "react-native"
import { RFValue } from "react-native-responsive-fontsize"
import styled, { css } from "styled-components/native"

export const Container = styled.View<{ width?: number; disabled?: boolean }>`
  width: ${({ width = 100 }) => width}%;

  ${({ disabled }) =>
    disabled &&
    css`
      opacity: 0.4;
    `}
`

export const Label = styled.Text`
  font-size: ${RFValue(15)}px;
  color: ${({ theme }) => theme.COLORS.GRAY_DARK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};
`

interface IBodyProps extends ViewProps {
  hasError: boolean
  isFocused: boolean
  isFilled?: boolean
}
export const Body = styled.View<IBodyProps>`
  width: 100%;
  flex-direction: row;
  height: ${RFValue(45)}px;
  align-items: center;
  border-radius: 14px;

  border-width: 1px;
  border-color: ${({ theme }) => theme.COLORS.INPUT_BODY_BORDER_EMPYT};
  ${({ isFocused, isFilled }) =>
    isFilled &&
    css`
      border-color: ${({ theme }) => theme.COLORS.INPUT_BODY_BORDER_FILLDED};
    `}

  ${({ hasError }) =>
    hasError &&
    css`
      border-color: ${({ theme }) => theme.COLORS.INPUT_BODY_BORDER_ERROR};
    `}
`

export const ErrorContainer = styled.View`
  width: 99%;
`
export const ErrorText = styled.Text`
  font-family: ${({ theme }) => theme.FONTS.MAIN_LIGHT};
  font-size: ${RFValue(10)}px;

  color: ${({ theme }) => theme.COLORS.INPUT_BODY_BORDER_ERROR};
`
