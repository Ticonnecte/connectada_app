import FullScreen from "@/components/fullscreen"
import { ContainerHome, FooterContainer, FooterText } from "./styles"
import { useHomeViewModel } from "./Home.viewmodel"
import React, { useEffect } from "react"
import { HomeServices } from "./components/moreServices"
import { HomeSocialMedia } from "./components/socialMedias"
import { HomeLocalCommerce } from "./components/localCommerce"
import { HomeDigitalDepartments } from "./components/digitalDepartments"
import { HomeGreeting } from "./components/greeting"
import { MyCity } from "./components/myCity"
import * as Notifications from "expo-notifications"

import { DigitalDepartments as DD } from "./components/digitalDepartments/styles"

import { HomeSectionNews } from "./components/HomeNews"
// import { HomeBanner } from "./components/HomeAD"
import HomeBanner from "./components/HomeAD"
import { HomeComunication } from "./components/comunication"
import { IconCard } from "@/components/home/iconCard"
import { BookOpenText, ChartBarStacked } from "lucide-react-native"
import { HomeComponentsStyles as HC } from "./components/styles"
import * as LucideIcons from "lucide-react-native"
import { useNavigation } from "@react-navigation/native"
import { HomeSectionCategoriasInfo } from "./components/homeInfo"
import { HomeInfoStyles as HI } from "./components/homeInfo/styles"

export function HomeScreenView(props: ReturnType<typeof useHomeViewModel>) {
	const {
		newsState,
		secretarias,
		handleSendToNewsPage,
		handleSendToSecretariaPage,
		handleSendToAllSecretariasPage,
		categoriasInfo,
		handleSendToInfoPage,
		applyColorIcon,
	} = props

	return (
		<FullScreen type="ScrowView">
			<ContainerHome>
				<HomeGreeting />

				<HC.TitleContainer>
					<ChartBarStacked size={26} color="#242325" />
					<HC.Title>Secretarias Digitais</HC.Title>
				</HC.TitleContainer>
				{!secretarias.length || (
					<DD.DepartmentsContainer>
						{secretarias?.map((secretaria) => (
							<IconCard
								icon={secretaria.iconeNome as keyof typeof LucideIcons}
								title={secretaria.nome}
								key={secretaria.id}
								onPress={() => {
									handleSendToSecretariaPage(secretaria.id)
								}}
							/>
						))}
						<IconCard
							icon="Plus"
							title="Ver Todos"
							onPress={() => {
								handleSendToAllSecretariasPage()
							}}
						/>
					</DD.DepartmentsContainer>
				)}

				<HomeComunication />
				<HomeSectionNews handleSendToNewsPage={handleSendToNewsPage} newsList={newsState.data ?? []} />
				{categoriasInfo.data?.map((categorias) => {
					const Icon = LucideIcons[categorias.iconeNome as keyof typeof LucideIcons] as React.ElementType

					return (
						<HI.Container style={{ marginTop: 10 }} key={categorias.id}>
							<HC.TitleContainer>
								{Icon && <Icon size={26} color={applyColorIcon(categorias.cor)} />}
								<HC.Title style={{ color: applyColorIcon(categorias.cor) }}>{categorias.nome}</HC.Title>
							</HC.TitleContainer>

							<HomeSectionCategoriasInfo
								handleSendToInfoPage={() => {
									handleSendToInfoPage(categorias.infoList)
								}}
								infoList={categorias.infoList ?? []}
							/>
						</HI.Container>
					)
				})}

				<HomeSocialMedia />
				<HomeBanner />
				{/* <MyCity /> */}
				<HomeServices />
				<HomeLocalCommerce />


				{/* <FooterContainer>
					<FooterText>Desenvolvido por Hie tec</FooterText>
				</FooterContainer> */}
			</ContainerHome>
		</FullScreen>
	)
}
