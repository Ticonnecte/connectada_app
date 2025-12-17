import styled, { css } from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"
import { IcontainerScrollable, IFullScreenProps } from "."

export const Container = styled.View<IcontainerScrollable>`
  flex: 1;

  background-color: ${({ theme, backgroundColor }) => backgroundColor};
  z-index: 100;
  ${({ center }) =>
    center &&
    css`
      align-items: center;
      justify-content: center;
    `};
  ${({ padding }) =>
    padding &&
    css`
      padding: 16px;
    `};
`
export const ContainerScrollable = styled.ScrollView<IFullScreenProps>`
  flex: 1;
  z-index: 100;
  ${({ padding }) =>
    padding &&
    css`
      padding: 16px;
    `};
  background-color: ${({ theme, backgroundColor }) => backgroundColor};
`
export const ContainerForm = styled.KeyboardAvoidingView<IFullScreenProps>`
  flex: 1;
  ${({ padding }) =>
    padding &&
    css`
      padding: 16px;
    `};
  background-color: ${({ theme, backgroundColor }) => backgroundColor};
`

export const Title = styled.Text`
  color: ${({ theme }) => theme.COLORS.BLACK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
  font-size: ${RFValue(16)}px;
  margin: ${RFValue(16)}px 0;
`
