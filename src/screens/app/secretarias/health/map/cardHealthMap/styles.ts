import { RFValue } from "react-native-responsive-fontsize"
import styled from "styled-components/native"

export const Container = styled.View`
  flex-direction: column;

  width: 250px;
  border-radius: 18px;
  padding: 8px;
`

export const Header = styled.ImageBackground`
  width: 100px;
  height: 100px;

  /* background-color: green; */
`

export const Body = styled.View``

export const Footer = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 6px;
`
export const Address = styled.Text`
  font-size: ${RFValue(18)}px;
  color: black;

  margin-bottom: 8px;
`

export const Status = styled.View<{ isOpen: boolean }>`
  background-color: ${({ isOpen }) => {
    return isOpen ? "green" : "red"
  }};
  width: 10px;
  border-radius: 100px;
  aspect-ratio: 1;
`

export const InfoText = styled.Text`
  color: black;
  font-size: ${RFValue(14)}px;
`
