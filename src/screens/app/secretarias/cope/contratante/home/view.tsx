import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { BookPlus, BookOpen, FileText } from "lucide-react-native"
import { Container } from "./styles"
import { useHireViewModel } from "./viewmodel"
import React from "react"
import { HireCard } from "./components/hireCard"
import { DefaultCard } from "../../../components/defaultCard"
import { useTheme } from "styled-components/native"

export function HireView(props: ReturnType<typeof useHireViewModel>) {
	const { handleSendToBankCV, handleSendToMyVacancies, handleSendToOpenVacancies } = props
	const { COLORS } = useTheme()
	return (
		<FullScreen>
			<Container>
				<DefaultCard
					icon={<BookPlus size={32} color={COLORS.PRIMARY_DARK} />}
					title="Abrir Vagas"
					onPress={handleSendToOpenVacancies}
				/>
				<DefaultCard
					icon={<BookOpen size={32} color={COLORS.PRIMARY_DARK} />}
					title="Minhas Vagas"
					onPress={handleSendToMyVacancies}
				/>
				<DefaultCard
					icon={<FileText size={32} color={COLORS.PRIMARY_DARK} />}
					title="Banco de CV"
					onPress={handleSendToBankCV}
				/>
			</Container>
		</FullScreen>
	)
}
