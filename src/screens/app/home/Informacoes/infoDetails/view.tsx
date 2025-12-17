import FullScreen from "@/components/fullscreen"

import {
	ContainerDetails,
	ContainerShare,
	Divider,
	ErrorContainer,
	ErrorMessage,
	InfoHeader,
	InfoImage,
	InfoTag,
	InfoTitle,
	LoadingContainer,
	ShareButton,
} from "./styles"

import RenderHTML from "react-native-render-html"

import useInfoDetailsViewModel from "./viewmodel"
import { ActivityIndicator, useWindowDimensions } from "react-native"
import theme from "@/styles/theme"

interface InfoDetailsViewProps {
	viewModel: ReturnType<typeof useInfoDetailsViewModel>
}

export function InfoDetailsView({ viewModel }: InfoDetailsViewProps) {
	const { error, info, isFetching } = viewModel
	const { width } = useWindowDimensions()

	if (isFetching) {
		return (
			<LoadingContainer>
				<ActivityIndicator size="large" color={theme.COLORS.PRIMARY_DARK} />
			</LoadingContainer>
		)
	}

	if (error) {
		return (
			<ErrorContainer>
				<ErrorMessage>{error.message}</ErrorMessage>
			</ErrorContainer>
		)
	}

	return (
		<FullScreen type="ScrowView">
			<ContainerDetails>
				{info?.fotoCapa && <InfoImage source={{ uri: info.fotoCapa }} />}

				<InfoHeader>
					<InfoTitle>{info?.lead}</InfoTitle>
					<ShareButton />
				</InfoHeader>

				<ContainerShare>
					<InfoTag> {info?.categoriaNome}</InfoTag>
					{/* <Share color="#4caf50" size={25} onPress={() => shareContent(Info?.key)} /> */}
				</ContainerShare>
				<Divider />

				{/* Renderizando o conteúdo HTML com estilos personalizados */}
				<RenderHTML
					contentWidth={width}
					source={{ html: info?.conteudo.replace(/<br\s*\/?>/g, " ") || "" }}
					tagsStyles={{
						h1: {
							fontSize: 28,
							fontWeight: "bold",
							color: "#333",
							marginBottom: 10,
						},
						h2: {
							fontSize: 24,
							fontWeight: "bold",
							color: "#555",
							marginBottom: 8,
						},
						p: {
							fontSize: 16,
							lineHeight: 24,
							color: "#444",
							marginBottom: 12,
						},
						img: {
							width: "100%",
							height: 200,
							borderRadius: 10,
							marginVertical: 12,
						},
						a: {
							color: "#4CAF50",
							textDecorationLine: "underline",
						},
					}}
					baseStyle={{
						fontFamily: "Poppins_400Regular", // Usando a fonte Poppins
						color: "#333",
					}}
				/>
			</ContainerDetails>
		</FullScreen>
	)
}

export default InfoDetailsView
