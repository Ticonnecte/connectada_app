import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { Backpack, GraduationCap, NotepadText, PencilRuler } from "lucide-react-native"
import { Container } from "./styles"
import { EducationCard } from "./components/educationCard"
import { useEducationViewModel } from "./viewmodel"
import React from "react"
import { DefaultCard } from "../../components/defaultCard"
import { useTheme } from "styled-components/native"

export function EducationView(props: ReturnType<typeof useEducationViewModel>) {
	const { handleSendToCourses, handleSendToProfessionals, handleSendToPrograms, handleSendToSchoolEnrollment } = props
	const { COLORS } = useTheme()

	return (
		<FullScreen>
			<Container>
				<DefaultCard
					title="Cursos"
					icon={<GraduationCap size={32} color={COLORS.PRIMARY_DARK} />}
					onPress={handleSendToCourses}
				/>
				<DefaultCard
					title="Escolas e Matrículas"
					icon={<Backpack size={32} color={COLORS.PRIMARY_DARK} />}
					onPress={handleSendToSchoolEnrollment}
				/>

				<DefaultCard
					title="Programas"
					icon={<NotepadText size={32} color={COLORS.PRIMARY_DARK} />}
					onPress={handleSendToPrograms}
				/>

				<DefaultCard
					title="Profissionais"
					icon={<PencilRuler size={32} color={COLORS.PRIMARY_DARK} />}
					onPress={handleSendToProfessionals}
				/>
			</Container>
		</FullScreen>
	)
}
