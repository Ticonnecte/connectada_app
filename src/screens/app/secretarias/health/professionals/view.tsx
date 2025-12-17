import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { UsersRound } from "lucide-react-native"
import { Container } from "./styles"
import { useProfessionalsViewModel } from "./viewmodel"
import React from "react"
import { DefaultCard } from "../../components/defaultCard"
import { useTheme } from "styled-components/native"

export function ProfessionalsView(props: ReturnType<typeof useProfessionalsViewModel>) {
	const { handleSendToAccreditation, handleGoToProfessionalsBySpecialty } = props
	const { COLORS } = useTheme()

	return (
		<FullScreen>
			<SearchBarNews />
			<Container>
				<DefaultCard
					icon={<UsersRound size={32} color={COLORS.PRIMARY_DARK} />}
					title="Credenciamento"
					onPress={handleSendToAccreditation}
				/>
				<DefaultCard
					icon={<UsersRound size={32} color={COLORS.PRIMARY_DARK} />}
					title="Profissional por Especialidade"
					onPress={handleGoToProfessionalsBySpecialty}
				/>
			</Container>
		</FullScreen>
	)
}
