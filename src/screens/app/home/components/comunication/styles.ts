import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

const Container = styled.View`
	margin-bottom: ${RFValue(20)}px;
`

const TitleContainer = styled.View`
	gap: 8px;
	flex-direction: row;
	align-items: center;
	margin-bottom: ${RFValue(20)}px;
`
const Title = styled.Text`
	margin-top: 6px;
	font-size: ${RFValue(12)}px;
	color: ${({ theme }) => theme.COLORS.BLACK};
	font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`

const ButtonsContainer = styled.View`
	flex-direction: row;
	flex-wrap: wrap;
	justify-content: space-between;
`
const Button = styled.TouchableOpacity.attrs({ activeOpacity: 0.5 })`
	width: 30%;
	align-items: center;
	justify-content: center;
	margin-bottom: 10px;
`

const IMG = styled.View`
	width: 100%;
	aspect-ratio: 1;
	border-radius: 10px;
	background-color: #eaeaea;
	justify-content: center;
	align-items: center;
`

const Text = styled.Text`
	text-align: center;
	justify-content: center;
	font-size: ${RFValue(9)}px;
	color: ${({ theme }) => theme.COLORS.BLACK};
	font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`

export const ComunicationStyles = { Button, Container, ButtonsContainer, IMG, Text, Title, TitleContainer }
