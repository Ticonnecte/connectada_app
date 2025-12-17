import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

export const Title = styled.Text`
  font-size: ${RFValue(12)}px;
  margin-top: ${RFValue(10)}px;

  color: ${({ theme }) => theme.COLORS.BLACK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`
export const NumberContainer = styled.View`
  border-radius: 50px;
  border: 1.5px solid #888790;
  width: 35px;
  height: 35px;
  padding: 1px;
  align-items: center;
  justify-content: center;
`

export const StepNumber = styled.Text`
  font-size: ${RFValue(16)}px;
  color: ${({ theme }) => theme.COLORS.PRIMARY_DARK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_REGULAR};
`

export const DescriptionGray = styled.Text`
  margin-top: ${RFValue(10)}px;
  font-size: ${RFValue(10)}px;
  margin-bottom: ${RFValue(10)}px;
  color: ${({ theme }) => theme.COLORS.GRAY_DARK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_LIGHT};
`
export const DescriptionBlack = styled.Text`
  margin-top: ${RFValue(10)}px;
  font-size: ${RFValue(10)}px;
  margin-bottom: ${RFValue(10)}px;
  color: ${({ theme }) => theme.COLORS.BLACK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_LIGHT};
`

export const TextContainer = styled.View`
  gap: 12px;
`
