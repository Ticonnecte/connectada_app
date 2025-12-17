import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"
import { RectButton } from "react-native-gesture-handler"

export const ContainerHome = styled.View`
  flex: 1;
`
export const DepartmentsContainer = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: space-between;
`

export const FooterContainer = styled.View`
  align-items: center;
  justify-content: center;
  margin-bottom: 30px;
`

export const FooterText = styled.Text`
  font-size: ${RFValue(10)}px;
  color: ${({ theme }) => theme.COLORS.GRAY_DARK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_LIGHT};
`
