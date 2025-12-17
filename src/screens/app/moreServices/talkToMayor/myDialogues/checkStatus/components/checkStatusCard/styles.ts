import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

const Container = styled.View`
  gap: 4px;
`

const Title = styled.Text`
  padding-left: 4px;
  font-size: ${RFValue(14)}px;
  color: ${({ theme }) => theme.COLORS.GRAY_DARK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`

const Date = styled.Text`
  padding-left: 4px;

  font-size: ${RFValue(12)}px;
  color: ${({ theme }) => theme.COLORS.GRAY_DARK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_REGULAR};
`

const DescContainer = styled.View`
  padding: 10px;
  align-items: flex-start;
  justify-content: center;
  border: 1px solid #888790;
  border-radius: 10px;
  margin-bottom: 20px;
`

const Desc = styled.Text`
  font-size: ${RFValue(12)}px;
  color: ${({ theme }) => theme.COLORS.GRAY_DARK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`

export const CheckStatusStyles = { Container, Date, Desc, DescContainer, Title }
