import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"
import { shadowTemplateThree } from "@/utils/styles"

const NewsContainer = styled.TouchableOpacity.attrs({ activeOpacity: 0.5 })`
  background-color: #eaeaea;
  border: 1px solid rgba(234, 234, 234, 0.87);
  padding: 14px;
  border-radius: 10px;
  ${shadowTemplateThree}
  margin-bottom: 26px;
`

const NewsUpContainer = styled.View`
  flex-direction: row;
`

const NewsUpTextContainer = styled.View`
  flex-direction: column;
  width: 60%;
  gap: 10px;
  padding-left: 6px;
`

const NewsTitle = styled.Text`
  padding-top: 10px;
  padding-bottom: 6px;
  font-size: ${RFValue(14)}px;
  color: ${({ theme }) => theme.COLORS.BLACK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`

const NewsContainerIMG = styled.View`
  width: 40%;
  align-items: center;
  justify-content: center;
`

const NewsIMG = styled.Image`
  width: 100%;
  height: 100px;
  border-radius: 10px;
`
const NewsBotContainer = styled.View`
  flex-direction: row;
  padding-top: 4px;
`

export const NewsCardStyles = {
  NewsContainer,
  NewsUpContainer,
  NewsUpTextContainer,
  NewsTitle,
  NewsContainerIMG,
  NewsIMG,
  NewsBotContainer,
}
