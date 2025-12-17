import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"
import { shadowTemplateOne, shadowTemplateThree } from "@/utils/styles"

export const Container = styled.View`
  margin-top: 40px;
  padding: 0 10px;
  gap: 20px;
  margin-bottom: 100px;
`

export const SecretariatsSection = styled.View`
  margin-bottom: 10px;
  width: 100%;
`

export const Title = styled.Text`
  font-size: ${RFValue(16)}px;
  color: ${({ theme }) => theme.COLORS.BLACK};
  font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
  margin-bottom: 14px;
`

export const SecretariatsRow = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  gap: 24px;
`
