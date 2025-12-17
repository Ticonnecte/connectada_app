import { ShoppingBasket, Store, Plus } from "lucide-react-native"
import { LocalCommerceStyles as LC } from "./styles"
import { HomeComponentsStyles as BS } from "../styles"
import { useNavigation } from "@react-navigation/native"
import { DynamicIcon } from "@/components/DynamicIcon"
import { useAppStartupData } from "@/contexts/appStartupData/appStartupDataContext"
import { useTheme } from "styled-components/native"

export function HomeLocalCommerce() {
	const navigation = useNavigation()
	const { COLORS } = useTheme()
	const { comerciosHome } = useAppStartupData()
	return (
		<LC.Container>
			<BS.TitleContainer>
				<Store size={26} color="#242325" />
				<BS.Title>Comércio Local </BS.Title>
			</BS.TitleContainer>

			<LC.InfoContainer onPress={() => navigation.navigate("MyCommerces")}>
				<LC.InfoContainerText>
					<LC.InfoTextBold>Área do vendedor</LC.InfoTextBold>
					<LC.InfoTextSemiBold>Comece a vender agora!</LC.InfoTextSemiBold>
				</LC.InfoContainerText>
				<LC.InfoContainerIMG>
					<ShoppingBasket size={54} color="#EAEAEA" />
				</LC.InfoContainerIMG>
			</LC.InfoContainer>

			<LC.MenuServiceContainer>
				{comerciosHome.map((comercio) => {
					return (
						<LC.ServiceButton
							key={comercio.id}
							onPress={() => {
								navigation.navigate("CommerceLojaHome", { id: comercio.id, name: comercio.nome })
							}}
						>
							<LC.ServiceIMG>
								<DynamicIcon name={comercio.iconeNome as any} size={40} color={COLORS.PRIMARY_DARK} />
							</LC.ServiceIMG>
							<LC.ServiceText>{comercio.nome}</LC.ServiceText>
						</LC.ServiceButton>
					)
				})}
				<LC.ServiceButton
					onPress={() => {
						navigation.navigate("CommerceHome")
					}}
				>
					<LC.ServiceIMG>
						<Plus size={40} color={COLORS.PRIMARY_DARK} />
					</LC.ServiceIMG>
					<LC.ServiceText>Todos</LC.ServiceText>
				</LC.ServiceButton>
			</LC.MenuServiceContainer>
		</LC.Container>
	)
}
