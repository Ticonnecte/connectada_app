import { Pressable } from "react-native"
import styled, { css } from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

export const Container = styled.View<{ maxWidth: boolean }>`
  gap: 4px;
  ${({ maxWidth }) => {
    if (!maxWidth) return
    return css`
      width: 100%;
      /* margin-right: auto; */
    `
  }}/* margin-bottom: 10px; */
`
export const Label = styled.Text<{
  color: string
}>`
  color: ${(props) => props.color};
  font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};
  font-size: ${RFValue(16)}px;
`

export const Value = styled.Text<{
  color: string
  textCenter: boolean
}>`
  padding: 12px 16px;

  align-self: flex-start;
  min-width: 80px;

  text-align: center;
  border: gray 2px dashed;

  border-radius: 12px;
  background-color: ${({ theme }) => theme.COLORS.INPUT};
  color: ${({ theme }) => theme.COLORS.BLACK};
  flex-shrink: 1;
  font-size: ${RFValue(16)}px;
  font-family: ${({ theme }) => theme.FONTS.MAIN_BOLD};
`
