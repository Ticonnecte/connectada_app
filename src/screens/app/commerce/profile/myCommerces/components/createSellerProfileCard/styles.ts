import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

const Container = styled.TouchableOpacity`
	background-color: ${({ theme }) => theme.COLORS.WHITE};
	padding: 16px 0 0;
	border-radius: 16px;
	flex-direction: column;
	gap: 6px;
`

const Row = styled.View`
	flex-direction: row;
	padding: 0 16px;
	align-items: center;
`

const IconContainer = styled.View``

const TextContent = styled.View`
	flex: 1;
	margin-left: 10px;
`

const Title = styled.Text`
	font-size: ${RFValue(14)}px;
	font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
	color: ${({ theme }) => theme.COLORS.BLACK};
`

const Subtitle = styled.Text`
	margin-top: 6px;
	font-size: ${RFValue(12)}px;
	color: ${({ theme }) => theme.COLORS.BLACK};
	font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};
	padding: 0 32px;
`

const Button = styled.View`
	/* margin-top: 12px; */
	background-color: ${({ theme }) => theme.COLORS.PRIMARY_DARK};
	border-bottom-left-radius: 16px;
	border-bottom-right-radius: 16px;
	padding: 3px 0;
	align-items: center;
`

const ButtonText = styled.Text`
	color: ${({ theme }) => theme.COLORS.WHITE};
	font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
	font-size: ${RFValue(14)}px;
`

export const sellerProfileCardStyles = {
	Container,
	IconContainer,
	Title,
	Subtitle,
	Button,
	ButtonText,
	Row,
	TextContent,
}
