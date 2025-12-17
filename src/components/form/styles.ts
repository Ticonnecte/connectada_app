import styled, { css } from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

export const ContentBodyFormTitle = styled.Text`
  font-family: ${({ theme }) => theme.FONTS.MAIN_REGULAR};
  font-size: ${RFValue(16)}px;
  color: black;
`

export const ContentBodyForm = styled.View<{ gap?: boolean }>`
  ${({ gap }) => {
    if (gap)
      return css`
        gap: 24px;
      `

    return css`
      justify-content: space-around;
    `
  }}
  padding: 8px 0;

  align-items: center;
  gap: 6px;
  height: 90%;
`
export const ContentFooterForm = styled.View`
  height: 10%;
  justify-content: flex-end;
  gap: 8px;
`
