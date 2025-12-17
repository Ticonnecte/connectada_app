import FullScreen from "@/components/fullscreen"
import { useHealthViewModel } from "./viewmodel"

import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"

import { Container } from "./styles"
import {
	Hospital,
	Dna,
	HeartPulse,
	PillBottle,
	Ambulance,
	FileHeart,
	Stethoscope,
	Microscope,
	UsersRound,
} from "lucide-react-native"
import { DefaultCard } from "../../components/defaultCard"
import { useTheme } from "styled-components/native"

export function HealthView(props: ReturnType<typeof useHealthViewModel>) {
	const {
		handleSendToHealthMap,
		handleSendToAppointment,
		handleSendToExams,
		handleSendToHealthAgents,
		handleSendToHealthSurveillance,
		handleSendToMedicines,
		handleSendToProfessionals,
		handleSendToUrgent,
		handleSendToVacines,
	} = props
	const { COLORS } = useTheme()

	return (
		<FullScreen>
			{/* <SearchBarNews /> */}
			<Container>
				<DefaultCard
					title="Agentes de Saúde"
					onPress={handleSendToHealthAgents}
					icon={<HeartPulse size={32} color={COLORS.PRIMARY_DARK} />}
				/>
				<DefaultCard
					title="Consultas"
					onPress={handleSendToAppointment}
					icon={<Stethoscope size={32} color={COLORS.PRIMARY_DARK} />}
				/>
				<DefaultCard
					title="Exames"
					onPress={handleSendToExams}
					icon={<Microscope size={32} color={COLORS.PRIMARY_DARK} />}
				/>
				<DefaultCard
					title="Medicamentos"
					onPress={handleSendToMedicines}
					icon={<PillBottle size={32} color={COLORS.PRIMARY_DARK} />}
				/>
				<DefaultCard
					title="Profissionais"
					onPress={handleSendToProfessionals}
					icon={<UsersRound size={32} color={COLORS.PRIMARY_DARK} />}
				/>
				<DefaultCard
					title="UBS"
					onPress={handleSendToHealthMap}
					icon={<Hospital size={32} color={COLORS.PRIMARY_DARK} />}
				/>
				<DefaultCard
					title="Urgência"
					onPress={handleSendToUrgent}
					icon={<Ambulance size={32} color={COLORS.PRIMARY_DARK} />}
				/>
				<DefaultCard
					title="Vacinas"
					onPress={handleSendToVacines}
					icon={<Dna size={32} color={COLORS.PRIMARY_DARK} />}
				/>
				<DefaultCard
					title="Vigilância Sanitária"
					onPress={handleSendToHealthSurveillance}
					icon={<FileHeart size={32} color={COLORS.PRIMARY_DARK} />}
				/>
			</Container>
		</FullScreen>
	)
}
