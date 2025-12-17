import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { Megaphone } from "lucide-react-native"
import { ButtonImage, Container, ServiceButton, ServiceText, Title, Image, ContainerButton } from "./styles"
import { useMoreServicesViewModel } from "./viewmodel"
import React from "react"
import Brasao from "@/assets/images/pages/home/brasao.png"
import TRE from "@/assets/images/pages/home/tre-pe.png"
import Prefeitura from "@/assets/images/pages/home/prefeitura.png"
import { useTheme } from "styled-components/native"

export function MoreServicesView(props: ReturnType<typeof useMoreServicesViewModel>) {
	const { handleSendToPrefecture, handleSendToTalkToMayor, handleSendToTre, handleSendToTjPe } = props
	const { COLORS } = useTheme()
	return (
		<FullScreen type="ScrowView">
			<Title>Mais Serviços</Title>
			<SearchBarNews />
			<Container>
				<ContainerButton>
					<ServiceButton onPress={handleSendToTjPe}>
						<ButtonImage>
							<Image source={Prefeitura} />
						</ButtonImage>
						<ServiceText>TJPE</ServiceText>
					</ServiceButton>

					<ServiceButton onPress={handleSendToTre}>
						<ButtonImage>
							<Image source={TRE} />
						</ButtonImage>
						<ServiceText>TRE-PE</ServiceText>
					</ServiceButton>

					<ServiceButton onPress={handleSendToPrefecture}>
						<ButtonImage>
							<Image source={Brasao} />
						</ButtonImage>
						<ServiceText>Machados</ServiceText>
					</ServiceButton>

					<ServiceButton onPress={handleSendToTalkToMayor}>
						<ButtonImage>
							<Megaphone size={60} color={COLORS.PRIMARY_DARK} />
						</ButtonImage>
						<ServiceText>Fale com o Prefeito</ServiceText>
					</ServiceButton>
				</ContainerButton>
			</Container>
		</FullScreen>
	)
}
