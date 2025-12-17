import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

const Container = styled.View`
  margin-top: 20px;
  padding: 0 10px;
  gap: 20px;
`

const Title = styled.Text`
  margin-bottom: 20px;
  text-align: center;
  justify-content: center;
  font-size: ${RFValue(16)}px;
  color: ${({ theme }) => theme.COLORS.BLACK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`
const BodyContainer = styled.View`
  height: 60%;
  gap: 20px;
`

const FooterContainer = styled.View`
  height: 40%;
  padding: 10px;
  justify-content: center;
  align-items: center;
`

const WhatsappButton = styled.TouchableOpacity.attrs({ activeOpacity: 0.5 })`
  margin-top: -10px;
  background-color: ${({ theme }) => theme.COLORS.PRIMARY_DARK};
  color: ${({ theme }) => theme.COLORS.WHITE};
  width: 100%;
  border-radius: 4px;
  padding: 6px;
`
const Text = styled.Text`
  text-align: center;
  justify-content: center;
  font-size: ${RFValue(16)}px;
  color: ${({ theme }) => theme.COLORS.WHITE};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`

export { Container, Title, FooterContainer, WhatsappButton, Text, BodyContainer }
