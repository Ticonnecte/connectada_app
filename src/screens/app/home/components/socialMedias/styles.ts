import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

const Container = styled.View`
	width: 100%;
	flex-direction: row;
	justify-content: space-around;
	align-items: center;
	padding: 10px 0;
	margin-bottom: ${RFValue(20)}px;
`

const Button = styled.TouchableOpacity.attrs({ activeOpacity: 0.5 })`
	align-items: center;
	justify-content: space-between;
`

const Image = styled.Image.attrs({ resizeMode: "contain" })`
	width: 40px;
	height: 40px;
`

const Text = styled.Text`
	font-size: ${RFValue(10)}px;
	color: ${({ theme }) => theme.COLORS.BLACK};
	font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`

export const SocialMediaStyles = { Container, Button, Text, Image }
