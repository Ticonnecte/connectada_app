import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { Microscope } from "lucide-react-native"
import { Container } from "./styles"
import { useExamsViewModel } from "./viewmodel"
import React from "react"
import { DefaultCard } from "../../components/defaultCard"
import { useTheme } from "styled-components/native"

export function ExamsView(props: ReturnType<typeof useExamsViewModel>) {
	const { handleSendToExamScheduling, handleSendToExamRescheduling, handleSendToResult } = props
	const { COLORS } = useTheme()

	return (
		<FullScreen>
			<SearchBarNews />
			<Container>
				<DefaultCard
					icon={<Microscope size={32} color={COLORS.PRIMARY_DARK} />}
					title="Agendamento de Exames"
					onPress={handleSendToExamScheduling}
				/>
				<DefaultCard
					icon={<Microscope size={32} color={COLORS.PRIMARY_DARK} />}
					title="Remarcação"
					onPress={handleSendToExamRescheduling}
				/>
				<DefaultCard
					icon={<Microscope size={32} color={COLORS.PRIMARY_DARK} />}
					title="Resultado"
					onPress={handleSendToResult}
				/>
			</Container>
		</FullScreen>
	)
}
