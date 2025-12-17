import { Dimensions } from "react-native"
import styled from "styled-components/native"


const { width } = Dimensions.get("window")

const Container = styled.View`
  width: 100%;
  border-radius: 10px;

  overflow: hidden;
  margin-bottom: 20px;
  aspect-ratio: 16/9;
`

export const HomeBannerStyles = { Container }
