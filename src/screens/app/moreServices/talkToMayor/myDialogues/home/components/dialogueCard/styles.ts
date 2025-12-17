import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

const Button = styled.TouchableOpacity.attrs({ activeOpacity: 0.5 })`
	width: 80%;
	max-width: 160px;
	background-color: #eaeaea;
	border-radius: 10px;
	padding: 10px;
`

const IMG = styled.Image.attrs({ resizeMode: "cover" })`
	width: 100%;
	height: 120px;
	border-radius: 10px;
`

const TextRow = styled.View`
	margin-top: 10px;
	padding: 0px 6px;
	margin-right: 4px;
	flex-direction: row;
	align-items: center;
	justify-content: space-around;
	margin-bottom: 4px;
`
const Seta = styled.View``

const Title = styled.Text`
	font-size: ${RFValue(11)}px;
	color: ${({ theme }) => theme.COLORS.BLACK};
	font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`

const Desc = styled.Text`
	padding: 0px 6px;
	font-size: ${RFValue(9)}px;
	color: ${({ theme }) => theme.COLORS.GRAY_DARK};
	font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`

export const DialogueCardStyles = { Button, Desc, IMG, TextRow, Title, Seta }
