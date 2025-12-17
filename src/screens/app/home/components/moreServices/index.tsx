import { ServiceStyles as SS } from "./styles"
import Brasao from "@/assets/images/pages/home/brasao.png"
import TRE from "@/assets/images/pages/home/tre-pe.png"
import Prefeitura from "@/assets/images/pages/home/prefeitura.png"
import { Megaphone, Plus } from "lucide-react-native"
import React from "react"
import { useNavigation } from "@react-navigation/native"
import { Linking } from "react-native"
import { useTheme } from "styled-components/native"

export function HomeServices() {
	const { COLORS } = useTheme()
	const { navigate } = useNavigation()

	function handleSendToTalkToMayor() {
		navigate("TalkToMayor")
	}
	function handleSendToMoreServices() {
		navigate("MoreServices")
	}

	function handleSendToPrefecture() {
		const url = "https://paulista.pe.gov.br/2024/dinamico/"
		Linking.openURL(url)
	}

	return (
		<>
			{/* <SS.TitleContainer>
        <SquarePlus size={26} color="#242325" />
        <SS.Title>Mais serviços</SS.Title>
      </SS.TitleContainer> */}
			<SS.ContainerButton>
				<SS.ServiceButton onPress={handleSendToTalkToMayor}>
					<SS.ButtonImage>
						<Megaphone size={60} color={COLORS.PRIMARY_DARK} />
					</SS.ButtonImage>
					<SS.ServiceText>Fale com o Prefeito</SS.ServiceText>
				</SS.ServiceButton>

				<SS.ServiceButton onPress={handleSendToPrefecture}>
					<SS.ButtonImage>
						<SS.Image source={Brasao} />
					</SS.ButtonImage>
					<SS.ServiceText>Machados</SS.ServiceText>
				</SS.ServiceButton>

				<SS.ServiceButton onPress={handleSendToMoreServices}>
					<SS.ButtonImage>
						<Plus size={60} color={COLORS.PRIMARY_DARK} />
					</SS.ButtonImage>
					<SS.ServiceText>Mais Serviços</SS.ServiceText>
				</SS.ServiceButton>
			</SS.ContainerButton>
		</>
	)
}
