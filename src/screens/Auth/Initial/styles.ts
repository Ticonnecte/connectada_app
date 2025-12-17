import { Dimensions, Pressable } from "react-native"
import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

const Container = styled.View`
  flex: 1;
  flex-direction: column;
  align-items: center;
  max-height: 80%;
`

const { width } = Dimensions.get("window")

const LogoHorizontalImage = styled.Image.attrs({ resizeMode: "contain" })`
  width: 80%;
`
const Art = styled.Image.attrs({ resizeMode: "contain" })`
  max-height: 50%;
  height: 300px;
`

const ContentFooter = styled.View`
  gap: 12px;
`

export const InitialStyles = { Container, Art, LogoHorizontalImage, ContentFooter }
