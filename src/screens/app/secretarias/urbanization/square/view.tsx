import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { Trees } from "lucide-react-native"
import { Container } from "./styles"
import { useSquareViewModel } from "./viewmodel"
import React from "react"
import { DefaultCard } from "../../components/defaultCard"
import { useTheme } from "styled-components/native"

export function SquareView(props: ReturnType<typeof useSquareViewModel>) {
	const { handleSendToSquareSearch, handleSendToMaintenance, handleSendToCleaning, handleSendToSafety } = props
	const { COLORS } = useTheme()

	return (
		<FullScreen>
			<Container>
				<DefaultCard
					icon={<Trees size={32} color={COLORS.PRIMARY_DARK} />}
					title="Buscar Praças"
					onPress={handleSendToSquareSearch}
				/>
				<DefaultCard
					icon={<Trees size={32} color={COLORS.PRIMARY_DARK} />}
					title="Manutenção"
					onPress={handleSendToMaintenance}
				/>
				<DefaultCard
					icon={<Trees size={32} color={COLORS.PRIMARY_DARK} />}
					title="Limpeza"
					onPress={handleSendToCleaning}
				/>
				<DefaultCard
					icon={<Trees size={32} color={COLORS.PRIMARY_DARK} />}
					title="Segurança"
					onPress={handleSendToSafety}
				/>
			</Container>
		</FullScreen>
	)
}
