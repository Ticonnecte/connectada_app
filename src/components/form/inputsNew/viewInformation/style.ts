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
  padding: 12px 16px 4px;

  align-self: flex-start;
  min-width: 80px;
  text-align: center;
  border: ${({ theme }) => theme.COLORS.INPUT_BODY_BORDER_FILLDED} 2px dashed;

  border-radius: 12px;
  font-size: ${RFValue(16)}px;

  color: ${({ theme }) => theme.COLORS.BLACK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};
  flex-shrink: 1;
`
