import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { FileUser, BriefcaseBusiness } from "lucide-react-native"
import { Container } from "./styles"
import { useEnquetesViewModel } from "./viewmodel"
import React from "react"
import { DefaultCard } from "@/screens/app/secretarias/components/defaultCard"
import { DefaultCardNoIcon } from "@/screens/app/secretarias/components/defaultCardNoIcon"
import { FlatList, RefreshControl } from "react-native"

export function EnquetesView(props: ReturnType<typeof useEnquetesViewModel>) {
	const { enquestesState, handleSendToQuestion, goToEnqueteApuracao } = props
	return (
		<FullScreen>
			<Container>
				<FlatList
					data={enquestesState.list}
					keyExtractor={(item) => item.id.toString()}
					renderItem={({ item }) => (
						<DefaultCardNoIcon
							title={item.nome}
							onPress={() => {
								if (!item.enqueteResposta) {
									handleSendToQuestion(item.id)
									return
								}
								goToEnqueteApuracao(item.id)
							}}
						/>
					)}
					contentContainerStyle={{ paddingBottom: 20, gap: 20 }}
					refreshControl={
						<RefreshControl
							refreshing={enquestesState.isPending || enquestesState.isFetchingNextPage}
							onRefresh={enquestesState.handleRefresh}
						/>
					}
					onEndReached={enquestesState.handleEndReached}
					onEndReachedThreshold={0.5}
				/>
			</Container>
		</FullScreen>
	)
}
