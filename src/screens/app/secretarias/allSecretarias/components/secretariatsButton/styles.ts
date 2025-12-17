import styled from "styled-components/native"
import { RFValue } from "react-native-responsive-fontsize"
import { shadowTemplateOne, shadowTemplateThree } from "@/utils/styles"

const SecretariatsButton = styled.TouchableOpacity.attrs({ activeOpacity: 0.5 })`
	width: 19%;

	align-items: center;
	justify-content: center;
`

const SecretariatsIMG = styled.View`
	width: 100%;
	height: 60px;
	padding: 10px;
	border-radius: 10px;
	background-color: #eaeaea;
	justify-content: center;
	align-items: center;
`

const SecretariatsText = styled.Text`
	margin-top: 6px;
	text-align: center;
	justify-content: center;
	font-size: ${RFValue(10)}px;
	color: ${({ theme }) => theme.COLORS.BLACK};
	font-family: ${({ theme }) => theme.FONTS.MAIN_MEDIUM};
	height: 56px;
`

export const AllSecretariatsStyles = { SecretariatsButton, SecretariatsIMG, SecretariatsText }
