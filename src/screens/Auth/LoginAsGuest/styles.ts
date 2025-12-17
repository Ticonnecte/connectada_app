import { ContentFooterForm } from "@/components/form/styles"
import { RFValue } from "react-native-responsive-fontsize"
import styled from "styled-components/native"

const ContainerHand = styled.View`
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
`

const WarningText = styled.Text`
  font-size: ${RFValue(16)}px;
  text-align: center;
  font-family: ${({ theme }) => theme.FONTS.MAIN_BOLD};

  text-align: center;
`

const ExplainText = styled.Text`
  text-align: center;
  font-size: ${RFValue(15)}px;

  color: ${({ theme }) => theme.COLORS.GRAY_DARK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};
  margin-top: 10px;
`

const ContentFooter = styled(ContentFooterForm)`
  gap: 12px;
`

export const GuestStyles = { ContainerHand, WarningText, ExplainText, ContentFooter }
