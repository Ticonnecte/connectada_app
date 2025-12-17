import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { FileUser, BookOpenCheck } from "lucide-react-native"
import { Container } from "./styles"
import { useWorkViewModel } from "./viewmodel"
import React from "react"
import { WorkCard } from "./components/workCard"
import { DefaultCard } from "../../../components/defaultCard"
import { useTheme } from "styled-components/native"

export function WorkView(props: ReturnType<typeof useWorkViewModel>) {
	const { handleSendToMyCV, handleSendToSeeVacancies } = props
	const { COLORS } = useTheme()

	return (
		<FullScreen>
			<Container>
				<DefaultCard
					icon={<FileUser size={32} color={COLORS.PRIMARY_DARK} />}
					title="Visualizar Vagas"
					onPress={handleSendToSeeVacancies}
				/>
				<DefaultCard
					icon={<BookOpenCheck size={32} color={COLORS.PRIMARY_DARK} />}
					title="Meu CV"
					onPress={handleSendToMyCV}
				/>
			</Container>
		</FullScreen>
	)
}
