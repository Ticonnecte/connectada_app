import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { FileUser, BriefcaseBusiness } from "lucide-react-native"
import { Container } from "./styles"
import { CopeCard } from "./components/copeCard"
import { useCopeViewModel } from "./viewmodel"
import React from "react"
import { DefaultCard } from "../../components/defaultCard"
import { useTheme } from "styled-components/native"

export function CopeView(props: ReturnType<typeof useCopeViewModel>) {
	const { handleSendToWantHire, handleSendToWantWork } = props
	const { COLORS } = useTheme()
	return (
		<FullScreen>
			<Container>
				<DefaultCard
					title="Quero Contratar"
					icon={<FileUser size={32} color={COLORS.PRIMARY_DARK} />}
					onPress={handleSendToWantHire}
				/>
				<DefaultCard
					title="Quero Trabalhar"
					icon={<BriefcaseBusiness size={32} color={COLORS.PRIMARY_DARK} />}
					onPress={handleSendToWantWork}
				/>
			</Container>
		</FullScreen>
	)
}
