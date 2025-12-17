import React from "react"
import { CommerceProfileDetailsViewModel } from "./viewmodel"
import { businessDetailStyles as S, TabTriggerTitle } from "./styles"
import { formatPhoneNumberWithDDI } from "@/utils/format/masks"
import StaticMap from "@/components/mapStatic"
import { Share2, Plus } from "lucide-react-native"
import FullScreen from "@/components/fullscreen"
import { Feather } from "@expo/vector-icons"
import { Tabs, TabsList, TabsPanel, TabsPanels, TabsTrigger } from "@/components/tabs"
import { RefreshControl, Text } from "react-native"
import { FlatList } from "react-native"
import { CardProduct } from "../../components/cardProduct"

interface Props extends ReturnType<typeof CommerceProfileDetailsViewModel> {}

export function CommerceProfileDetailsView(props: Props) {
	const {
		comercio,
		produtosState,
		isLoading,
		openWhatsApp,
		onShare,
		onAddProduct,
		onEditCommerce,
		handlePressDelete,
		handleProductDelete,
		handleProductEdit,
	} = props

	console.log(JSON.stringify(comercio, null, 2))
	return (
		<FullScreen isLoadingPage={isLoading} type="ScrowView">
			<S.Container>
				<S.Header>
					<S.Image source={{ uri: `${comercio.fotoCapa}?v=${Date.now()}` }} />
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

							<S.SectionTitle>Administração</S.SectionTitle>
							<S.AdminActions>
								<S.AdminButton onPress={onAddProduct}>
									<Plus size={18} color="#FFF" />
									<S.AdminText>Produto/Serviço</S.AdminText>
								</S.AdminButton>
								<S.AdminButton onPress={onEditCommerce}>
									<Feather name="edit-2" size={18} color="#FFF" />
									<S.AdminText>Editar Comércio</S.AdminText>
								</S.AdminButton>
								<S.AdminButton danger onPress={handlePressDelete}>
									<Feather name="trash-2" size={18} color="#FFF" />
									<S.AdminText>Excluir Comércio</S.AdminText>
								</S.AdminButton>
							</S.AdminActions>
						</TabsPanel>
						<TabsPanel index={1}>
							<FlatList
								data={produtosState.list}
								keyExtractor={(item) => item.id.toString()}
								renderItem={({ item }) => (
									<CardProduct
										id={item.id}
										editable={true}
										photoUrl={item.fotoCapa}
										title={item.nome}
										description={item.descricao}
										amount={item.valor}
										handleDelete={() => {
											handleProductDelete(item.id)
										}}
										handleEdit={() => handleProductEdit(item.id, item)}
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
