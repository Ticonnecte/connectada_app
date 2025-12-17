import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { HeartPulse } from "lucide-react-native"
import { Container } from "./styles"
import { useAppointmentsViewModel } from "./viewmodel"
import React from "react"
import { DefaultCard } from "../../components/defaultCard"
import { useTheme } from "styled-components/native"

export function AppointmentsView(props: ReturnType<typeof useAppointmentsViewModel>) {
	const {
		handleSendToAppointment,
		handleSendToRescheduling,
		handleSendToConsultation,
		handleSendToRegistered,
		handleSendToHistory,
	} = props

	const { COLORS } = useTheme()

	return (
		<FullScreen>
			<SearchBarNews />
			<Container>
				<DefaultCard
					icon={<HeartPulse size={32} color={COLORS.PRIMARY_DARK} />}
					title="Agendamento de Consultas"
					onPress={handleSendToAppointment}
				/>
				<DefaultCard
					icon={<HeartPulse size={32} color={COLORS.PRIMARY_DARK} />}
					title="Remarcação"
					onPress={handleSendToRescheduling}
				/>
				<DefaultCard
					icon={<HeartPulse size={32} color={COLORS.PRIMARY_DARK} />}
					title="Atendimento Domiciliar"
					onPress={handleSendToConsultation}
				/>
				<DefaultCard
					icon={<HeartPulse size={32} color={COLORS.PRIMARY_DARK} />}
					title="Profissionais Credenciados"
					onPress={handleSendToRegistered}
				/>
				<DefaultCard
					icon={<HeartPulse size={32} color={COLORS.PRIMARY_DARK} />}
					title="Atendimento Domiciliar"
					onPress={handleSendToHistory}
				/>
			</Container>
		</FullScreen>
	)
}
