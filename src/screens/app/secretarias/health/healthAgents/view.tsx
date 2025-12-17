import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { HeartPulse } from "lucide-react-native"
import { Container } from "./styles"
import { useAgentsViewModel } from "./viewmodel"
import React from "react"
import { DefaultCard } from "../../components/defaultCard"
import { useTheme } from "styled-components/native"

export function AgentsView(props: ReturnType<typeof useAgentsViewModel>) {
	const { handleSendToResidentialVisit, handleSendToVisitTracking, handleSendToConsultation } = props
	const { COLORS } = useTheme()

	return (
		<FullScreen>
			<SearchBarNews />
			<Container>
				<DefaultCard
					icon={<HeartPulse size={32} color={COLORS.PRIMARY_DARK} />}
					title="Solicitar Visita Residencial"
					onPress={handleSendToResidentialVisit}
				/>
				<DefaultCard
					icon={<HeartPulse size={32} color={COLORS.PRIMARY_DARK} />}
					title="Acompanhamento de Visita"
					onPress={handleSendToVisitTracking}
				/>
				<DefaultCard
					icon={<HeartPulse size={32} color={COLORS.PRIMARY_DARK} />}
					title="Consulta de Agentes de Saúde"
					onPress={handleSendToConsultation}
				/>
			</Container>
		</FullScreen>
	)
}
