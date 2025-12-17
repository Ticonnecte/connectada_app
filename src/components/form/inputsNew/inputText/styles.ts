import { TouchableOpacity } from "react-native"
import { RFValue } from "react-native-responsive-fontsize"
import styled, { css } from "styled-components/native"

const InputText = styled.TextInput`
	flex: 1;
	align-items: center;

	font-size: ${RFValue(16)}px;

	color: ${({ theme }) => theme.COLORS.INPUT_TEXT};
	font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};

	padding: 0 ${RFValue(10)}px;
`

const EyeButton = styled.TouchableOpacity`
	padding: 0 ${RFValue(10)}px;
`
export const inputTextStyle = { InputText, EyeButton }
