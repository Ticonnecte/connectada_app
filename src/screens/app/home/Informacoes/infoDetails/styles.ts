import styled from "styled-components/native"

import { useFonts } from "@expo-google-fonts/poppins"


export const LoadingContainer = styled.View`
	flex: 1;
	justify-content: center;
	align-items: center;
	background-color: #fff;
`

export const ErrorContainer = styled.View`
	flex: 1;
	justify-content: center;
	align-items: center;
`

export const ErrorMessage = styled.Text`
	color: red;
	font-size: 16px;
	text-align: center;
`

export const ContainerDetails = styled.View`
	flex: 1;
	background-color: #fff;
	padding: 16px;
`

export const InfoImage = styled.Image`
	width: 100%;
	height: 200px;
	border-radius: 10px;
	margin-bottom: 10px;
`

export const InfoHeader = styled.View`
	flex-direction: row;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 10px;
`

export const InfoTitle = styled.Text`
	font-size: 22px;
	font-weight: bold;
	color: #333;
	flex: 1;
`

export const ShareButton = styled.TouchableOpacity`
	padding: 8px;
`

export const InfoTag = styled.Text`
	background-color: #0d4b8c;
	color: white;
	padding: 4px 10px;
	border-radius: 5px;
	font-size: 14px;
	font-weight: bold;
	align-self: flex-start;
	margin-bottom: 8px;
	top: 2px;
`

export const Divider = styled.View`
	height: 1px;
	background-color: #ccc;
	margin-bottom: 12px;
	top: 10px;
	bottom: 5px;
`

export const InfoContent = styled.Text`
	font-size: 16px;
	line-height: 24px;
	color: #444;
	text-align: justify;
	margin-top: 16px;
	margin-bottom: 16px;
	font-weight: normal;
`

export const InfoContentImage = styled.Image`
	width: 100%;
	height: 250px;
	margin-top: 12px;
	margin-bottom: 12px;
	border-radius: 10px;
	object-fit: cover;
`

export const ContainerShare = styled.View`
	width: 100%;
	flex-direction: row;
	align-items: center;
	justify-content: space-between;
	top: 8px;
`
