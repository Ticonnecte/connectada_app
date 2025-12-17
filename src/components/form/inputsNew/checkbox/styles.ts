import styled, { css } from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

export const Container = styled.TouchableOpacity`
  width: 100%;
  flex-direction: row;
  align-items: center;
  gap: 12px;
  width: 100%;
`
export const Label = styled.Text`
  flex: 1; /* Adiciona flexibilidade para ocupar o espaço restante */
  flex-wrap: wrap; /* Permite quebra de linha */
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
  font-size: ${RFValue(14)}px;
  color: ${({ theme }) => theme.COLORS.INPUT_PLACEHOLDER};
`
