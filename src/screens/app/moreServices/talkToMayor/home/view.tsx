import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { MessagesSquare, MessageSquareDot, BookOpenText } from "lucide-react-native"
import { CardsContainer, Container } from "./styles"
import { useMayorViewModel } from "./viewmodel"
import React from "react"
import { MayorCard } from "./components/mayorCard"
import { IconCard } from "@/components/home/iconCard"
import * as LucideIcons from "lucide-react-native"
import { useTheme } from "styled-components/native"

export function MayorView(props: ReturnType<typeof useMayorViewModel>) {
	const { handleSendToCreateDialogue, handleSendToMyDialogues, PreConfigs } = props
	const { COLORS } = useTheme()
	return (
		<FullScreen type="ScrowView">
			<Container>
				<MayorCard
					icon={<MessageSquareDot size={32} color={COLORS.PRIMARY_DARK} />}
					title="Meus Diálogos"
					onPress={handleSendToMyDialogues}
				/>

				{PreConfigs ? (
					<CardsContainer>
						<IconCard
							icon="MessagesSquare"
							title="Personalizado"
							onPress={() => {
								handleSendToCreateDialogue(0)
							}}
						/>
						{PreConfigs.map((d) => (
							<IconCard
								title={d.nome}
								key={d.key}
								icon={d.iconeNome as keyof typeof LucideIcons}
								onPress={() => {
									handleSendToCreateDialogue(d.id)
								}}
							/>
						))}
					</CardsContainer>
				) : (
					<></>
				)}
			</Container>
		</FullScreen>
	)
}
