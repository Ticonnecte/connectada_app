import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { Slack, NotepadText, Hospital, HandHeart } from "lucide-react-native"
import { Container } from "./styles"
import { SocialServiceCard } from "./components/socialServiceCard"
import { useSocialServiceViewModel } from "./viewmodel"
import React from "react"
import { DefaultCard } from "../../components/defaultCard"
import { useTheme } from "styled-components/native"

export function SocialServiceView(props: ReturnType<typeof useSocialServiceViewModel>) {
	const { handleSendToCaps, handleSendToCras, handleSendToPrograms, handleSendToReception, handleSendToSocialAgent } =
		props
	const { COLORS } = useTheme()

	return (
		<FullScreen>
			<Container>
				<DefaultCard
					title="Acolhimento"
					icon={<HandHeart size={32} color={COLORS.PRIMARY_DARK} />}
					onPress={handleSendToReception}
				/>
				<DefaultCard
					title="Agente Social"
					icon={<Slack size={32} color={COLORS.PRIMARY_DARK} />}
					onPress={handleSendToSocialAgent}
				/>
				<DefaultCard
					title="CAPS"
					icon={<Hospital size={32} color={COLORS.PRIMARY_DARK} />}
					onPress={handleSendToCaps}
				/>
				<DefaultCard
					title="CRAS"
					icon={<Hospital size={32} color={COLORS.PRIMARY_DARK} />}
					onPress={handleSendToCras}
				/>
				<DefaultCard
					title="Programas"
					icon={<NotepadText size={32} color={COLORS.PRIMARY_DARK} />}
					onPress={handleSendToPrograms}
				/>
			</Container>
		</FullScreen>
	)
}
