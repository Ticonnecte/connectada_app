import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"
import { RectButton } from "react-native-gesture-handler"

const BannerContainer = styled.View``

const BannerIMG = styled.Image``

const Title = styled.Text``

const BottomContainer = styled.View`
  justify-content: space-between;
`

const Line = styled.View`
  justify-content: center;
  align-items: center;
  height: 1.5px;
  background-color: ${({ theme }) => theme.COLORS.GRAY_DARK};
`

export const NewsDetailsStyles = {
  BannerContainer,
  BannerIMG,
  Title,
  BottomContainer,
  Line,
}
