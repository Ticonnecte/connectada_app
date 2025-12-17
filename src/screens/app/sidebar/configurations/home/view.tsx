import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { BellRing, CircleUserRound, KeyRound } from "lucide-react-native"
import { Container, Title } from "./styles"
import { useConfigurationsViewModel } from "./viewmodel"
import React from "react"
import { DefaultCard } from "@/screens/app/secretarias/components/defaultCard"
import { useTheme } from "styled-components/native"

export function ConfigurationsView(props: ReturnType<typeof useConfigurationsViewModel>) {
	const { handleSendToNotifications, handleSendToAccount, handleSendToChangePassword } = props
	const { COLORS } = useTheme()

	return (
		<FullScreen>
			<Container>
				<Title>Opções</Title>
				{/* <DefaultCard
          icon={<CircleUserRound size={32} color={COLORS.PRIMARY_DARK} />}
          title="Conta"
          onPress={handleSendToAccount}
        /> */}
				<DefaultCard
					icon={<BellRing size={32} color={COLORS.PRIMARY_DARK} />}
					title="Notificações"
					onPress={handleSendToNotifications}
				/>
				<DefaultCard
					icon={<KeyRound size={32} color={COLORS.PRIMARY_DARK} />}
					title="Alterar senha"
					onPress={handleSendToChangePassword}
				/>
			</Container>
		</FullScreen>
	)
}
