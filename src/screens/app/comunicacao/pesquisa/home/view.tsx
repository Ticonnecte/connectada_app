import FullScreen from "@/components/fullscreen"
import { Container } from "./styles"
import { usePesquisaViewModel } from "./viewmodel"
import React from "react"
import { DefaultCardNoIcon } from "@/screens/app/secretarias/components/defaultCardNoIcon"
import { FlatList, Linking, RefreshControl } from "react-native"

export function PesquisaView(props: ReturnType<typeof usePesquisaViewModel>) {
	const { dataPesquisasState } = props

	return (
		<FullScreen>
			<Container>
				<FlatList
					data={dataPesquisasState.list}
					keyExtractor={(item) => item.id.toString()}
					renderItem={({ item }) => (
						<DefaultCardNoIcon
							title={item.nome}
							onPress={() => {
								Linking.openURL(item.googleFormsUrl)
							}}
						/>
					)}
					contentContainerStyle={{ paddingBottom: 20, gap: 20 }}
					refreshControl={
						<RefreshControl
							refreshing={dataPesquisasState.isPending || dataPesquisasState.isFetchingNextPage}
							onRefresh={dataPesquisasState.handleRefresh}
						/>
					}
					onEndReached={dataPesquisasState.handleEndReached}
					onEndReachedThreshold={0.5}
				/>
			</Container>
		</FullScreen>
	)
}
