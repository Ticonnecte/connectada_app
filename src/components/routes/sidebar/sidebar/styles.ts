import { RFValue } from "react-native-responsive-fontsize"
import styled from "styled-components/native"

const Container = styled.View`
  flex-direction: column;
  padding: 20px;
  flex: 1;
  justify-content: space-between;
`
const Body = styled.View`
  flex-direction: column;
  gap: 10px;
`

const Item = styled.TouchableOpacity.attrs({ activeOpacity: 0.5 })`
  flex-direction: row;
  align-items: center;
  padding: 10px 0;
`

const Label = styled.Text`
  padding-top: 3px;
  margin-left: 10px;
  font-size: 16px;
  color: #333;
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`
const UserContainer = styled.View`
  margin-bottom: 10px;
`

const Username = styled.Text`
  justify-content: center;
  align-items: center;
  font-size: ${RFValue(12)}px;
  color: ${({ theme }) => theme.COLORS.BLACK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};
`

const Email = styled.Text`
  justify-content: center;
  align-items: center;
  font-size: ${RFValue(10)}px;
  color: ${({ theme }) => theme.COLORS.GRAY_DARK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_REGULAR};
`

const Footer = styled.TouchableOpacity.attrs({ activeOpacity: 0.5 })`
  flex-direction: row;
  align-items: center;
  margin-bottom: 10px;
`

export const SideBarStyles = { UserContainer, Container, Body, Item, Label, Username, Email, Footer }
