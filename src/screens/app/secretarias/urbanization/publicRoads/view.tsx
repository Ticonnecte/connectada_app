import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { TrafficCone } from "lucide-react-native"
import { Container } from "./styles"
import { usePublicRoadsViewModel } from "./viewmodel"
import React from "react"
import { DefaultCard } from "../../components/defaultCard"
import { useTheme } from "styled-components/native"

export function PublicRoadsView(props: ReturnType<typeof usePublicRoadsViewModel>) {
	const {
		handleSendToRepairs,
		handleSendToStreetCleaning,
		handleSendToPaving,
		handleSendToTreeTrimming,
		handleSendToDebrisRemoval,
	} = props

	const { COLORS } = useTheme()

	return (
		<FullScreen>
			<Container>
				<DefaultCard
					icon={<TrafficCone size={32} color={COLORS.PRIMARY_DARK} />}
					title="Tapa Buraco"
					onPress={handleSendToRepairs}
				/>
				<DefaultCard
					icon={<TrafficCone size={32} color={COLORS.PRIMARY_DARK} />}
					title="Limpeza de Vias"
					onPress={handleSendToStreetCleaning}
				/>
				<DefaultCard
					icon={<TrafficCone size={32} color={COLORS.PRIMARY_DARK} />}
					title="Pavimentação"
					onPress={handleSendToPaving}
				/>
				<DefaultCard
					icon={<TrafficCone size={32} color={COLORS.PRIMARY_DARK} />}
					title="Poda de Árvores"
					onPress={handleSendToTreeTrimming}
				/>
				<DefaultCard
					icon={<TrafficCone size={32} color={COLORS.PRIMARY_DARK} />}
					title="Retirada de Entulho"
					onPress={handleSendToDebrisRemoval}
				/>
			</Container>
		</FullScreen>
	)
}
