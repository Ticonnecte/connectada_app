import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"
import { shadowTemplateThree } from "@/utils/styles"

const Container = styled.View`
	margin-bottom: ${RFValue(40)}px;
`

const InfoContainer = styled.TouchableOpacity.attrs({
	activeOpacity: 0.8,
})`
	flex-direction: row;
	justify-content: space-between;
	border-radius: 10px;
	padding: 12px;
	background-color: ${({ theme }) => theme.COLORS.PRIMARY_DARK};
	margin-bottom: ${RFValue(20)}px;
	${shadowTemplateThree}
`

const InfoContainerText = styled.View`
	flex-direction: column;
	width: 65%;
	text-align: center;
	justify-content: center;
`

const InfoTextBold = styled.Text`
	font-size: ${RFValue(12)}px;
	color: ${({ theme }) => theme.COLORS.WHITE};
	font-family: ${({ theme }) => theme.FONTS.MAIN_BOLD};
`

const InfoTextSemiBold = styled.Text`
	font-size: ${RFValue(12)}px;
	color: ${({ theme }) => theme.COLORS.WHITE};
	font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};
`

const InfoContainerIMG = styled.View`
	width: 35%;
	align-items: center;
	justify-content: center;
`

const MenuServiceContainer = styled.View`
	flex-direction: row;
	flex-wrap: wrap;
	justify-content: space-between;
`
const ServiceButton = styled.TouchableOpacity.attrs({ activeOpacity: 0.5 })`
	/* max-width: 85px; */
	width: 23%;
	align-items: center;
	justify-content: center;
`

const ServiceIMG = styled.View`
	width: 100%;
	aspect-ratio: 1;
	border-radius: 10px;
	background-color: #eaeaea;
	justify-content: center;
	align-items: center;
`

const ServiceText = styled.Text`
	text-align: center;
	justify-content: center;
	font-size: ${RFValue(9)}px;
	color: ${({ theme }) => theme.COLORS.BLACK};
	font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
	height: 40px;
`

export const LocalCommerceStyles = {
	Container,

	ServiceButton,
	InfoContainer,
	InfoContainerText,
	InfoTextBold,
	InfoTextSemiBold,
	InfoContainerIMG,
	MenuServiceContainer,
	ServiceIMG,
	ServiceText,
}
