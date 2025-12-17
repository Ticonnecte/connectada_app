import { Calendar, CreditCard, FileText, LogOut, Settings, UserRound, Wallet, CircleHelp } from "lucide-react-native"
import { SideBarStyles as SB } from "./styles"
import { DrawerContentComponentProps } from "@react-navigation/drawer"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import useSessionAppStore from "@/infra/store/sessionApp"
import useSessionStore from "@/store/session"
import React from "react"
import { useNavigation } from "@react-navigation/native"
import { logoutUseCase } from "@/service/auth/logoutUseCase"

interface SidebarItem {
	label: string
	Icon: React.ElementType
	action: () => void
}

export function SideBar(props: DrawerContentComponentProps) {
	const { user, isGuest } = useSessionStore()
	const { exec: logout } = logoutUseCase()
	const { navigate } = useNavigation()

	const sidebarItems: SidebarItem[] = [
		{
			label: "Meu perfil",
			Icon: UserRound,
			action: () => {
				navigate("Profile")
			},
		},
		{
			label: "Opções",
			Icon: Settings,
			action: () => {
				navigate("Configurations")
			},
		},
		// { label: "Meus Protocolos", Icon: FileText, action: () => {} },
		// { label: "Meus agendamentos", Icon: Calendar, action: () => {} },
		// { label: "Carteiras", Icon: Wallet, action: () => {} },
	]

	function sendToAjuda() {
		navigate("Ajuda")
	}

	function handleLogout() {
		logout()
	}

	return (
		<SB.Container>
			<SB.Body>
				{isGuest ? (
					<SB.UserContainer>
						<SB.Username>Convidado</SB.Username>
					</SB.UserContainer>
				) : (
					<SB.UserContainer>
						<SB.Username>{user.nome}</SB.Username>
						<SB.Email>{user.email}</SB.Email>
					</SB.UserContainer>
				)}

				{sidebarItems.map(({ label, Icon, action }, index) => (
					<SB.Item key={index} onPress={action}>
						<Icon size={24} color="#333" />
						<SB.Label>{label}</SB.Label>
					</SB.Item>
				))}
				<SB.Item onPress={handleLogout}>
					<LogOut size={24} color="#333" />
					<SB.Label>Sair da conta</SB.Label>
				</SB.Item>
			</SB.Body>
			<SB.Footer onPress={sendToAjuda}>
				<CircleHelp size={24} color="#333" />
				<SB.Label>Precisa de ajuda?</SB.Label>
			</SB.Footer>
		</SB.Container>
	)
}
