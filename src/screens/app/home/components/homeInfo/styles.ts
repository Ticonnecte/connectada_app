import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"
import { shadowTemplateThree } from "@/utils/styles"

const Container = styled.View`
	margin-bottom: ${RFValue(10)}px;
`

const InfoContainer = styled.TouchableOpacity.attrs({ activeOpacity: 0.5 })`
	background-color: #eaeaea;
	padding: 14px;
	border-radius: 10px;
`

const InfoUpContainer = styled.View`
	flex-direction: row;
	padding-bottom: 10px;
`

const Line = styled.View`
	justify-content: center;
	align-items: center;
	height: 1.5px;
	background-color: ${({ theme }) => theme.COLORS.PRIMARY_DARK};
`

const InfoUpTextContainer = styled.View`
	flex-direction: column;
	width: 65%;
	gap: 10px;
	padding-left: 6px;
`

const InfoPinContainer = styled.View`
	width: 25%;
	align-items: center;
	justify-content: center;
	background-color: ${({ theme }) => theme.COLORS.PRIMARY_DARK};
	padding: 6px;
	border-radius: 50px;
`

const InfoPin = styled.Text`
	font-size: ${RFValue(12)}px;
	color: ${({ theme }) => theme.COLORS.WHITE};
	font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};
`

const InfoTitle = styled.Text`
	padding-top: 10px;
	padding-bottom: 6px;
	font-size: ${RFValue(12)}px;
	color: ${({ theme }) => theme.COLORS.BLACK};
	font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`

const InfoContainerIMG = styled.View`
	width: 35%;
	align-items: center;
	justify-content: center;
`

const InfoIMG = styled.Image`
	border-width: 1px;
	border-color: ${({ theme }) => theme.COLORS.BLACK};
	border-radius: 4px;
	width: 110px;
	height: 110px;
`

const InfoBotContainer = styled.View`
	width: 100%;
	flex-direction: row;
	justify-content: space-between;
	align-items: center;
	padding-top: 4px;
`
const CircleContainer = styled.View`
	align-items: center;
	justify-content: space-evenly;
	flex-direction: row;
	gap: 10px;
	padding-top: 10px;
`

const Circle = styled.View`
	width: 15px;
	height: 15px;
	border-radius: 50px;
	background-color: ${({ theme }) => theme.COLORS.GRAY_DARK};
`

const GreenCircle = styled.View`
	width: 15px;
	height: 15px;
	border-radius: 50px;
	background-color: ${({ theme }) => theme.COLORS.PRIMARY_DARK};
`
const GreenTextContainer = styled.View`
	justify-content: center;
	padding-top: 12px;
	padding-left: 24px;
`

const GreenText = styled.Text`
	font-size: ${RFValue(10)}px;
	color: ${({ theme }) => theme.COLORS.PRIMARY_DARK};
	font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};
`

export const HomeInfoStyles = {
	Container,

	InfoContainer,
	InfoUpContainer,
	InfoBotContainer,
	Line,
	InfoUpTextContainer,
	InfoContainerIMG,
	InfoIMG,
	InfoPin,
	InfoTitle,
	InfoPinContainer,
	Circle,
	GreenCircle,
	GreenText,
	GreenTextContainer,
	CircleContainer,
}
