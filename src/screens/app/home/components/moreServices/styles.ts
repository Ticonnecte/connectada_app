import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

const Container = styled.View``

const TitleContainer = styled.View`
	gap: 8px;
	flex-direction: row;
	margin-bottom: ${RFValue(14)}px;
	align-items: center;
`

const Title = styled.Text`
	font-size: ${RFValue(12)}px;
	color: ${({ theme }) => theme.COLORS.BLACK};
	font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`
const ContainerButton = styled.View`
	width: 100%;
	flex-direction: row;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 30px;
	margin-top: 30px;
`

const ServiceButton = styled.TouchableOpacity.attrs({ activeOpacity: 0.5 })`
	flex-direction: column;
	width: 30%;
	justify-content: center;
	align-items: center;
	gap: 6px;
`

const ButtonImage = styled.View`
	width: 100%;
	aspect-ratio: 1;
	border: 1.5px solid ${({ theme }) => theme.COLORS.PRIMARY_DARK};
	border-radius: 10px;
	justify-content: center;
	align-items: center;
	background-color: #eaeaea;
	padding: 8px;
	height: max-content;
`

const Image = styled.Image.attrs({ resizeMode: "contain" })`
	height: 100%;
`

const ServiceText = styled.Text`
	text-align: center;
	justify-content: center;
	font-size: ${RFValue(9)}px;
	color: ${({ theme }) => theme.COLORS.BLACK};
	font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
	height: 40px;
`

export const ServiceStyles = {
	Image,
	Container,
	ButtonImage,
	TitleContainer,
	Title,
	ContainerButton,
	ServiceText,
	ServiceButton,
}
