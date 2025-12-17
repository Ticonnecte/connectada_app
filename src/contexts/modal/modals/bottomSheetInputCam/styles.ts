import styled, { css } from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"
import { IFullScreenProps } from "@/components/fullscreen"

export const Container = styled.View`
  flex: 1;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  /* gap: 32px; */
`

export const Title = styled.Text`
  color: ${({ theme }) => theme.COLORS.BLACK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
  font-size: ${RFValue(16)}px;
`

export const Content = styled.View`
  flex: 1;
  flex-direction: row;

  justify-content: center;
  align-items: center;
  gap: 32px;
`

export const ButtonContent = styled.TouchableOpacity`
  flex-direction: column;
  gap: 8px;
  background-color: ${({ theme }) => theme.COLORS.WHITE};
  border-radius: 12px;
  width: 88px;
  /* aspect-ratio: 1; */
  /* height: 88px; */
  align-items: center;
  justify-content: space-between;
  padding: 8px;
  padding-top: 16px;
`

export const ButtonText = styled.Text`
  color: ${({ theme }) => theme.COLORS.BLACK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
  font-size: ${RFValue(12)}px;
`
