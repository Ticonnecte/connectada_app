import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"
import { variants } from "."

type variantType = (typeof variants)[keyof typeof variants]

const Container = styled.View<variantType>`
  width: 16.25%;
  align-items: center;
  justify-content: center;
  background-color: ${({ backgroundColor }) => backgroundColor};
  padding: 6px;
  border-radius: 50px;
`

const Pin = styled.Text<variantType>`
  font-size: ${RFValue(12)}px;
  color: ${({ color }) => color};
  font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};
`

export const BadgeStyles = { Container, Pin }
