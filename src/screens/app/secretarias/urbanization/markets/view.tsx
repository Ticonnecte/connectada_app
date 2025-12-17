import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { ShoppingBasket } from "lucide-react-native"
import { Container } from "./styles"
import { useMarketsViewModel } from "./viewmodel"
import React from "react"
import { DefaultCard } from "../../components/defaultCard"
import { useTheme } from "styled-components/native"

export function MarketsView(props: ReturnType<typeof useMarketsViewModel>) {
	const { handleSendToMarketHours, handleSendToRegistration, handleSendToBoxes } = props
	const { COLORS } = useTheme()

	return (
		<FullScreen>
			<Container>
				<DefaultCard
					icon={<ShoppingBasket size={32} color={COLORS.PRIMARY_DARK} />}
					title="Horários"
					onPress={handleSendToMarketHours}
				/>
				<DefaultCard
					icon={<ShoppingBasket size={32} color={COLORS.PRIMARY_DARK} />}
					title="Cadastro Feirante"
					onPress={handleSendToRegistration}
				/>
				<DefaultCard
					icon={<ShoppingBasket size={32} color={COLORS.PRIMARY_DARK} />}
					title="Barracas e Boxes"
					onPress={handleSendToBoxes}
				/>
			</Container>
		</FullScreen>
	)
}
