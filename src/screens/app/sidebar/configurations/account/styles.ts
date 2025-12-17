import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

export const Container = styled.View`
  margin-top: 20px;
  padding: 0 10px;
  gap: 20px;
`

export const Title = styled.Text`
  text-align: center;
  justify-content: center;
  font-size: ${RFValue(16)}px;
  color: ${({ theme }) => theme.COLORS.BLACK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`

export const Touchable = styled.TouchableOpacity.attrs({ activeOpacity: 0.5 })`
  width: 100%;
`

export const Label = styled.Text`
  margin-top: -10px;
  font-size: ${RFValue(12)}px;
  color: ${({ theme }) => theme.COLORS.PRIMARY_DARK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};
`

export const InputLimiter = styled.View`
  width: 20%;
`
