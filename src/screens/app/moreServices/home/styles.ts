import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"

export const Container = styled.View`
	margin-top: 40px;
	padding: 0 10px;
	gap: 20px;
`
export const ContainerButton = styled.View`
	width: 100%;
	flex-direction: row;
	flex-wrap: wrap;
	justify-content: space-between;
	align-items: center;
`

export const ServiceButton = styled.TouchableOpacity.attrs({ activeOpacity: 0.5 })`
	flex-direction: column;
	width: 30%;
	justify-content: center;
	align-items: center;
	gap: 6px;
`

export const ButtonImage = styled.View`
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

export const Image = styled.Image.attrs({ resizeMode: "contain" })`
	height: 100%;
`

export const ServiceText = styled.Text`
	text-align: center;
	justify-content: center;
	font-size: ${RFValue(9)}px;
	color: ${({ theme }) => theme.COLORS.BLACK};
	font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
	height: 40px;
	margin-bottom: 6px;
`

export const Title = styled.Text`
	margin-bottom: 20px;
	margin-top: 20px;
	text-align: center;
	justify-content: center;
	font-size: ${RFValue(14)}px;
	color: ${({ theme }) => theme.COLORS.BLACK};
	font-family: ${({ theme }) => theme.FONTS.MAIN_SEMIBOLD};
`
