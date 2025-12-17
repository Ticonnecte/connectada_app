import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { LampCeiling } from "lucide-react-native"
import { Container } from "./styles"
import { useIlluminationViewModel } from "./viewmodel"
import React from "react"
import { DefaultCard } from "../../components/defaultCard"
import { useTheme } from "styled-components/native"

export function IlluminationView(props: ReturnType<typeof useIlluminationViewModel>) {
	const { handleSendToLightingRequest, handleSendToMaintenance } = props
	const { COLORS } = useTheme()

	return (
		<FullScreen>
			<Container>
				<DefaultCard
					icon={<LampCeiling size={32} color={COLORS.PRIMARY_DARK} />}
					title="Solicitação de Iluminação"
					onPress={handleSendToLightingRequest}
				/>
				<DefaultCard
					icon={<LampCeiling size={32} color={COLORS.PRIMARY_DARK} />}
					title="Manutenção de Poste"
					onPress={handleSendToMaintenance}
				/>
			</Container>
		</FullScreen>
	)
}
