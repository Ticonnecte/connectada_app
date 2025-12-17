import FullScreen from "@/components/fullscreen"
import { FileUser, BriefcaseBusiness, Hospital } from "lucide-react-native"
import SearchBarNews from "../../news/home/components/searchBarNews"
import { useAllSecretariatsViewModel } from "./viewmodel"
import { Container, SecretariatsRow, SecretariatsSection, Title } from "./styles"
import { SecretariatsButton } from "./components/secretariatsButton"
import { DynamicIcon } from "@/components/DynamicIcon"
import { useTheme } from "styled-components/native"

export function AllSecretariatsView(props: ReturnType<typeof useAllSecretariatsViewModel>) {
	const { secretarias, sentToPage } = props
	const { COLORS } = useTheme()
	return (
		<FullScreen type="ScrowView">
			<SearchBarNews />
			<Container>
				{secretarias.map((secretaria) => {
					return (
						<SecretariatsSection key={secretaria.id}>
							<Title>{secretaria.nome}</Title>
							<SecretariatsRow>
								{secretaria.secretariaMenuList.map((subitem) => {
									return (
										<SecretariatsButton
											key={subitem.id.SecretariaId + subitem.id.OrdemIdx}
											icon={<DynamicIcon name={subitem.iconeNome as any} size={40} color={COLORS.PRIMARY_DARK} />}
											label={subitem.titulo}
											onPress={() => {
												sentToPage(subitem)
											}}
										/>
									)
								})}
							</SecretariatsRow>
						</SecretariatsSection>
					)
				})}
			</Container>
		</FullScreen>
	)
}
