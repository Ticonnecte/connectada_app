import { BookOpenText, ChartBarStacked, PencilLine, Notebook, NotepadText, EthernetPort } from "lucide-react-native"
import { ComunicationStyles as CS } from "./styles"
import { useNavigation } from "@react-navigation/native"
import { Linking } from "react-native"
import { useTheme } from "styled-components/native"

export function HomeComunication() {
	const { COLORS } = useTheme()

	const { navigate } = useNavigation()

	function handleSendToEnquete() {
		navigate("Enquetes")
	}

	function handleSendToPesquisa() {
		navigate("Pesquisas")
	}

	function handleSendToAgenda() {
		// const url = "https://www.mapacultural.pe.gov.br/eventos#list"
		// Linking.openURL(url)
		navigate("AgendaCultural")
	}

	return (
		<CS.Container>
			<CS.TitleContainer>
				<EthernetPort size={26} color="#242325" />
				<CS.Title>Comunicação</CS.Title>
			</CS.TitleContainer>

			<CS.ButtonsContainer>
				<CS.Button onPress={handleSendToEnquete}>
					<CS.IMG>
						<NotepadText size={60} color={COLORS.PRIMARY_DARK} />
					</CS.IMG>
					<CS.Text>Enquete</CS.Text>
				</CS.Button>

				<CS.Button onPress={handleSendToPesquisa}>
					<CS.IMG>
						<PencilLine size={60} color={COLORS.PRIMARY_DARK} />
					</CS.IMG>
					<CS.Text>Pesquisa</CS.Text>
				</CS.Button>

				<CS.Button onPress={handleSendToAgenda}>
					<CS.IMG>
						<Notebook size={60} color={COLORS.PRIMARY_DARK} />
					</CS.IMG>
					<CS.Text>Agenda Cultural</CS.Text>
				</CS.Button>
			</CS.ButtonsContainer>
		</CS.Container>
	)
}
