import { RFValue } from "react-native-responsive-fontsize"
import styled from "styled-components/native"

export const Container = styled.View`
  margin-top: 20px;
  padding: 0 10px;
  gap: 20px;
  justify-content: center;
`

export const CardContainer = styled.TouchableOpacity.attrs({ activeOpacity: 0.8 })`
  padding: 12px;
  background-color: ${({ theme }) => theme.COLORS.WHITE};
  border-radius: 10px;
  align-items: center;
`

export const CardImage = styled.Image`
  width: 100px;
  height: 100px;
  aspect-ratio: 1;
  border-radius: 64px;
`

export const CardTitle = styled.Text`
  text-align: center;
  font-size: ${RFValue(18)}px;
  font-family: ${({ theme }) => theme.FONTS.MAIN_BOLD};
  color: ${({ theme }) => theme.COLORS.PRIMARY_MAIN};
  margin-top: 6px;
`

export const CardLabelText = styled.Text`
  font-size: ${RFValue(12)}px;
  font-family: ${({ theme }) => theme.FONTS.MAIN_REGULAR};
`

export const CardText = styled.Text`
  font-size: ${RFValue(12)}px;
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
 
`
export const CardRow = styled.View`
  margin-top: 4px;
  flex-direction: row;
  align-items: flex-start;
  gap: 6px;
`
