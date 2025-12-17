import { RFValue } from "react-native-responsive-fontsize"
import styled from "styled-components/native"

const Container = styled.View`
	flex: 1;
	flex-direction: column;
	gap: 6px;
	background-color: #eaeaea;
	/* background-color: red; */
	padding: 10px;
	border-radius: 10px;
`

const StartContent = styled.View`
	flex-direction: row;
	align-items: center;
	gap: 12px;
`

const Photo = styled.Image`
	/* width: 100px;
	height: 100px;
	border-radius: 10px; */
	width: 100px;
	aspect-ratio: 12 / 10;
	border-radius: 12px;
`

const EndContent = styled.View`
	flex: 1;
`

const TextContent = styled.View`
	flex-direction: column;
	flex: 1;
	gap: 2px;
`

const Title = styled.Text`
	font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
	font-size: ${RFValue(14)}px;
`

const Description = styled.Text`
	font-family: ${({ theme }) => theme.FONTS.MAIN_REGULAR};
	font-size: ${RFValue(12)}px;
`

const Amount = styled.Text`
	font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
	font-size: ${RFValue(15)}px;
`

const EditRow = styled.View`
	flex-direction: row;
	align-items: center;
	margin-top: 10px;
	justify-content: space-between;
`

const IconsContainer = styled.View`
	gap: 20px;
	flex-direction: row;
`

const IconButton = styled.TouchableOpacity.attrs({ activeOpacity: 0.5 })``

export default {
	Container,
	StartContent,
	Photo,
	EndContent,
	Title,
	Description,
	Amount,
	TextContent,
	EditRow,
	IconsContainer,
	IconButton,
}
