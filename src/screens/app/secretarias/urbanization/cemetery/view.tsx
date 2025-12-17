import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { University, ShoppingBasket, LampCeiling } from "lucide-react-native"
import { Container } from "./styles"
import { useCemeteryViewModel } from "./viewmodel"
import React from "react"
import { DefaultCard } from "../../components/defaultCard"
import { useTheme } from "styled-components/native"

export function CemeteryView(props: ReturnType<typeof useCemeteryViewModel>) {
	const { handleSendToSearch, handleSendToBurial, handleSendToTransfer } = props
	const { COLORS } = useTheme()

	return (
		<FullScreen>
			<Container>
				<DefaultCard
					icon={<University size={32} color={COLORS.PRIMARY_DARK} />}
					title="Buscar Cemitérios e Covas"
					onPress={handleSendToSearch}
				/>
				<DefaultCard
					icon={<University size={32} color={COLORS.PRIMARY_DARK} />}
					title="Solicitação de Sepultamento"
					onPress={handleSendToBurial}
				/>
				<DefaultCard
					icon={<University size={32} color={COLORS.PRIMARY_DARK} />}
					title=" Solicitação de Transferência"
					onPress={handleSendToTransfer}
				/>
			</Container>
		</FullScreen>
	)
}
