import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

const Container = styled.View`
	flex-direction: column;
	padding: 12px;
	background-color: ${({ theme }) => theme.COLORS.WHITE};
	border-radius: 12px;
`

const RowHeader = styled.TouchableOpacity`
	flex-direction: row;
	align-items: center;
	/* justify-content: space-between; */
	gap: 12px;
`

const Separator = styled.View`
	width: 100%;
	height: 1px;
	margin: 12px 0 8px;
	background-color: ${({ theme }) => theme.COLORS.GRAY_DARK};
`

const RowFooter = styled.View`
	width: 100%;
	flex-direction: row;
	justify-content: flex-end;
	align-items: center;
	padding: 0px 4px;
`

const Image = styled.Image.attrs({
	resizeMode: 'cover'
})`
	flex-direction: column;
	width: 100px;
	height: 80px;
	aspect-ratio: 10 / 8;
	border-radius: 12px;
	gap: 2px;
`

const TextContent = styled.View`
	flex-direction: column;
	flex: 1;
	gap: 2px;
`

const Title = styled.Text`
	font-size: ${RFValue(12)}px;
	flex-shrink: 1;
	color: ${({ theme }) => theme.COLORS.BLACK};
	font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`

const Text = styled.Text`
	font-size: ${RFValue(10)}px;
	flex-shrink: 1;

	color: ${({ theme }) => theme.COLORS.GRAY_DARK};
	font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`

const Subtext = styled.Text`
	font-size: ${RFValue(10)}px;
	flex-shrink: 1;

	color: ${({ theme }) => theme.COLORS.GRAY_DARK};
	font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};
`


const FooterTouchable = styled.TouchableOpacity`
	align-items: center;
	justify-content: center;
`

const FooterTouchableText = styled.Text`
	font-size: ${RFValue(10)}px;
	color: ${({ theme }) => theme.COLORS.BLACK};
`

export const comercioHomeItemStyles = {
	Container,
	RowHeader,
	Separator,
	RowFooter,
	Image,
	Title,
	Text,
	Subtext,
	TextContent,
	FooterTouchable,
	FooterTouchableText,
}
