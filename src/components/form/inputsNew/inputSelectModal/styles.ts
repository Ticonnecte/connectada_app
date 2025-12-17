import styled, { css } from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"
import { RectButton } from "react-native-gesture-handler"
import { Dimensions, TextInput, TouchableOpacity } from "react-native"

export const ModalContainer = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.COLORS.WHITE};

  padding: 12px;
`

export const ModalHeader = styled.View`
  margin-bottom: 12px;
  flex-direction: row;
  position: relative;
  align-items: center;
  justify-content: center;

  width: 100%;
  height: 50px;
`
export const ModalTitle = styled.Text`
  font-size: ${RFValue(16)}px;
  font-family: ${({ theme }) => theme.FONTS.MAIN_BOLD};
  color: ${({ theme }) => theme.COLORS.WHITE};
`

export const ModalCloseButton = styled(TouchableOpacity)`
  position: absolute;

  right: 4px;
  width: 50px;
  height: 50px;
  align-items: center;
  justify-content: center;
  border-radius: 28px;
`
export const InputContent = styled.View`
  flex-direction: row;
  gap: 2px;
  align-items: center;
  padding: 0 ${RFValue(10)}px;
  background-color: ${({ theme }) => theme.COLORS.INPUT};
  border-radius: ${RFValue(5)}px;
  margin-bottom: 12px;
`
export const InputText = styled(TextInput)`
  flex: 1;
  align-items: center;
  font-size: ${RFValue(16)}px;
  color: ${({ theme }) => theme.COLORS.INPUT_TEXT};
  font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};

  padding: 0 ${RFValue(10)}px;
`

export const IconContainerRight = styled.View`
  width: ${RFValue(55)}px;
  height: ${RFValue(50)}px;
  justify-content: center;
  align-items: center;
  background-color: transparent;
`

export const ListItem = styled.TouchableOpacity`
  width: 100%;

  border: 2px solid ${({ theme }) => theme.COLORS.GRAY_DARK};

  border-radius: 16px;

  align-items: flex-start;
  justify-content: center;
  padding: 8px 16px;
`
export const ListItemText = styled.Text`
  font-size: ${RFValue(16)}px;
  font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};
  color: ${({ theme }) => theme.COLORS.GRAY_DARK};
`

export const FakeInputContainer = styled.View<{ disabled?: boolean }>`
  width: 100%;
  ${({ disabled }) =>
    disabled &&
    css`
      opacity: 0.4;
    `}
`

export const FakeInputLabel = styled.Text<{
  color: "INPUT_LABEL_WHITE" | "INPUT_LABEL_BLACK"
}>`
  color: ${({ theme, color }) => theme.COLORS[color]};
  font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};
  font-size: ${RFValue(15)}px;
  margin-bottom: 2px;
`

export const FakeInputBody = styled.TouchableOpacity<{ hasValue: boolean; hasError: boolean }>`
  width: 100%;
  flex-direction: row;
  height: ${RFValue(45)}px;
  align-items: center;
  border-radius: 14px;
  padding: 0 ${RFValue(10)}px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.COLORS.INPUT_BODY_BORDER_EMPYT};

  ${({ hasValue }) =>
    hasValue &&
    css`
      border-color: ${({ theme }) => theme.COLORS.INPUT_BODY_BORDER_FILLDED};
    `}

  ${({ hasError }) =>
    hasError &&
    css`
      border-color: ${({ theme }) => theme.COLORS.INPUT_BODY_BORDER_ERROR};
    `}
`

export const FakeInputText = styled.Text<{ hasValue: boolean }>`
  flex: 1;
  align-items: center;

  font-size: ${RFValue(16)}px;

  /* color: ${({ theme }) => theme.COLORS.INPUT_TEXT}; */
  font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};

  ${({ hasValue }) => {
    if (hasValue)
      return css`
        color: ${({ theme }) => theme.COLORS.PRIMARY_DARK};
      `

    return css`
      color: ${({ theme }) => theme.COLORS.INPUT_PLACEHOLDER};
    `
  }}
`
export const ErrorContainer = styled.View`
  width: 99%;
`
export const ErrorText = styled.Text`
  font-family: ${({ theme }) => theme.FONTS.MAIN_LIGHT};
  font-size: ${RFValue(10)}px;

  color: ${({ theme }) => theme.COLORS.INPUT_BODY_BORDER_ERROR};
`
