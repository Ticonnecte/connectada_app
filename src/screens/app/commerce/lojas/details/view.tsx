import FullScreen from "@/components/fullscreen"
import { CormecioLojaDetailsViewModel } from "./viewmode"
import { businessDetailStyles as S } from "../../profile/details/styles"
import React from "react"
import { formatPhoneNumberWithDDI } from "@/utils/format/masks"
import StaticMap from "@/components/mapStatic"
import { Tabs, TabsList, TabsTrigger, TabsPanels, TabsPanel } from "@/components/tabs"
import { Plus } from "lucide-react-native"
import { Feather } from "@expo/vector-icons"
import { FlatList, RefreshControl } from "react-native"
import { CardProduct } from "../../components/cardProduct"
import { TabTriggerTitle } from "../../profile/details/styles"

export function CormecioLojaDetailsView(props: ReturnType<typeof CormecioLojaDetailsViewModel>) {
	const { comercio, isLoading, openWhatsApp, onShare, produtosState } = props
	return (
		<FullScreen isLoadingPage={isLoading} type="ScrowView">
			<S.Container>
				<S.Header>
					<S.Image source={{ uri: `${comercio?.fotoCapa}?v=${Date.now()}` }} />
					<S.Info>
						<S.Title>{comercio?.nome}</S.Title>
						<S.Address numberOfLines={2}>{comercio?.enderecoCompleto}</S.Address>
						<S.Schedule>
							Abre às {comercio?.abreAs} • Fecha às {comercio?.fechaAs}
						</S.Schedule>
					</S.Info>
				</S.Header>

				<Tabs defaultIndex={0}>
					<TabsList>
						<TabsTrigger index={0}>
							<TabTriggerTitle>Geral</TabTriggerTitle>
						</TabsTrigger>
						<TabsTrigger index={1}>
							<TabTriggerTitle>Produtos</TabTriggerTitle>
						</TabsTrigger>
					</TabsList>

					<TabsPanels>
						<TabsPanel index={0}>
							<S.SectionTitle>Descrição</S.SectionTitle>
							<S.Description>{comercio?.descricao}</S.Description>

							<S.ActionsRow>
								<S.WhatsAppButton onPress={() => openWhatsApp(comercio?.numeroWhatsApp)}>
									<Feather name="message-circle" size={24} color="#155724" />
									<S.WhatsAppText>{formatPhoneNumberWithDDI(comercio?.numeroWhatsApp ?? "")}</S.WhatsAppText>
								</S.WhatsAppButton>

								<S.ShareButton onPress={onShare}>
									<Feather name="share-2" size={24} color="#fff" />
									<S.ShareText>Compartilhar</S.ShareText>
								</S.ShareButton>
							</S.ActionsRow>

							<S.MapContent>
								<StaticMap address={comercio?.enderecoCompleto ?? ""} />
							</S.MapContent>
						</TabsPanel>
						<TabsPanel index={1}>
							<FlatList
								data={produtosState.list}
								keyExtractor={(item) => item.id.toString()}
								renderItem={({ item }) => (
									<CardProduct
										id={item.id}
										photoUrl={item.fotoCapa}
										title={item.nome}
										description={item.descricao}
										amount={item.valor}
									/>
								)}
								contentContainerStyle={{ padding: 16, gap: 16 }}
								showsVerticalScrollIndicator={false}
								refreshControl={
									<RefreshControl refreshing={produtosState.isPending} onRefresh={produtosState.handleRefresh} />
								}
								onEndReached={produtosState.handleEndReached}
								onEndReachedThreshold={0.5}
							/>
						</TabsPanel>
					</TabsPanels>
				</Tabs>
			</S.Container>
		</FullScreen>
	)
}
