import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { University, ShoppingBasket, Trees, LampCeiling, TrafficCone } from "lucide-react-native"
import { Container } from "./styles"
import { useUrbanizationViewModel } from "./viewmodel"
import React from "react"
import { DefaultCard } from "../../components/defaultCard"
import { useTheme } from "styled-components/native"

export function UrbanizationView(props: ReturnType<typeof useUrbanizationViewModel>) {
	const { COLORS } = useTheme()

	const {
		handleSendToCemeteries,
		handleSendToIllumination,
		handleSendToMarkets,
		handleSendToPublicRoads,
		handleSendToSquare,
	} = props
	return (
		<FullScreen>
			<Container>
				<DefaultCard
					title="Cemitérios"
					icon={<University size={32} color={COLORS.PRIMARY_DARK} />}
					onPress={handleSendToCemeteries}
				/>
				<DefaultCard
					title="Iluminação"
					icon={<LampCeiling size={32} color={COLORS.PRIMARY_DARK} />}
					onPress={handleSendToIllumination}
				/>
				<DefaultCard
					title="Mercado e Feiras"
					icon={<ShoppingBasket size={32} color={COLORS.PRIMARY_DARK} />}
					onPress={handleSendToMarkets}
				/>
				<DefaultCard
					title="Praças"
					icon={<Trees size={32} color={COLORS.PRIMARY_DARK} />}
					onPress={handleSendToSquare}
				/>
				<DefaultCard
					title="Vias Públicas"
					icon={<TrafficCone size={32} color={COLORS.PRIMARY_DARK} />}
					onPress={handleSendToPublicRoads}
				/>
			</Container>
		</FullScreen>
	)
}
