import { ViewProps } from "react-native"
import { RFValue } from "react-native-responsive-fontsize"
import styled from "styled-components/native"

type TQuestionApurationContent = ViewProps & {
  percentWidth: number
}

export const Title = styled.Text`
  font-family: ${({ theme }) => theme.FONTS.MAIN_BOLD};
  color: ${({ theme }) => theme.COLORS.BLACK};
  text-align: center;
  font-size: 20px;
  margin-bottom: 16px;
`

export const Container = styled.View`
  flex: 1;
  gap: 8px;
`

export const QuestionContainer = styled.View`
  width: 100%;
  gap: 4px;
`

export const QuestionLabel = styled.Text`
  font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};
  color: ${({ theme }) => theme.COLORS.INPUT_LABEL_BLACK};
`

export const QuestionApurationWrapper = styled.View`
  width: 100%;
  background-color: ${({ theme }) => theme.COLORS.GRAY_DARK};
  overflow: hidden;
  position: relative;
  border-radius: 6px;
  min-height: 40px;
  max-height: 40px;
  justify-content: center;
  align-items: center;
`

export const QuestionApurationContent = styled.View<TQuestionApurationContent>`
  position: absolute;
  background-color: ${({ theme }) => theme.COLORS.PRIMARY_DARK};
  height: 100%;
  width: ${({ percentWidth }) => percentWidth}%;
  left: 0px;
`

export const QuestionApurationPercent = styled.Text`
  font-size: ${RFValue(14)}px;
  font-family: ${({ theme }) => theme.FONTS.MAIN_BOLD};
  color: ${({ theme }) => theme.COLORS.WHITE};
`
