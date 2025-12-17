import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"
import { shadowTemplateThree } from "@/utils/styles"

const CardBody = styled.TouchableOpacity.attrs({ activeOpacity: 0.5 })`
  flex-direction: column;
  width: 100%;
  padding: 14px 24px;
  background-color: #eaeaea;
  border-radius: 10px;
  ${shadowTemplateThree}
`
const Title = styled.Text`
  justify-content: center;
  align-items: center;
  font-size: ${RFValue(14)}px;
  color: ${({ theme }) => theme.COLORS.GRAY_DARK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};
`

const Desc = styled.Text`
  justify-content: center;
  align-items: center;
  font-size: ${RFValue(10)}px;
  color: ${({ theme }) => theme.COLORS.GRAY_DARK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_REGULAR};
`

const InfoContainer = styled.View`
  flex-direction: row;
  justify-content: space-between;
`

const TextColumn = styled.View`
  margin-top: 20px;
  flex-direction: column;
`

const ButtonContainer = styled.View`
  justify-content: flex-end;
  align-items: center;
`

const Button = styled.TouchableOpacity.attrs({ activeOpacity: 0.5 })`
  background-color: ${({ theme }) => theme.COLORS.PRIMARY_DARK};
  height: 50px;
  border-radius: 10px;
  align-items: center;
  justify-content: center;
  padding: 10px;
`

const ButtonText = styled.Text`
  font-size: ${RFValue(12)}px;
  color: ${({ theme }) => theme.COLORS.WHITE};
  font-family: ${({ theme }) => theme.FONTS.MAIN_REGULAR};
`

export const SeeVacanciesStyles = {
  CardBody,
  Button,
  Desc,
  Title,
  TextColumn,
  InfoContainer,
  ButtonText,
  ButtonContainer,
}
