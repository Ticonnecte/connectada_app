import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"
import { shadowTemplateOne, shadowTemplateThree } from "@/utils/styles"

const SecretariaButton = styled.TouchableOpacity.attrs({ activeOpacity: 0.5 })`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: 14px 24px;
  background-color: #eaeaea;
  border-radius: 10px;
  ${shadowTemplateThree}
`

const Icon = styled.View`
  align-items: center;
  justify-content: center;
`

const IconText = styled.View`
  flex: 1;
  flex-direction: row;
  align-items: center;
  gap: 10px;
`

const Title = styled.Text`
  flex-shrink: 1;
  flex-wrap: wrap;
  padding-top: 3px;
  justify-content: center;
  align-items: center;
  font-size: ${RFValue(14)}px;
  color: ${({ theme }) => theme.COLORS.BLACK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_REGULAR};
`

export const SecretariaStyles = {
  SecretariaButton,
  Title,
  IconText,
  Icon,
}
