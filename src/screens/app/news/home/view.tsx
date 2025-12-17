import React from "react"
import { FlatList, RefreshControl } from "react-native"
import FullScreen from "@/components/fullscreen"
import NewsCard from "@/components/NewsComponents/NewsCard/NewsCard"
import NewsCounter from "@/components/NewsComponents/NewsCounter/NewsCounter"
import SearchBarNews from "./components/searchBarNews"
import useNewsViewModel from "./viewmodel"
import SearchBar from "@/components/searchBar"

interface NewsHomeViewProps {
	viewModel: ReturnType<typeof useNewsViewModel>
}

export function NewsHomeView({ viewModel }: NewsHomeViewProps) {
	const { newsState, search } = viewModel

	return (
		<FullScreen>
			<SearchBar searchText={search.value} onChangeSearchText={search.set} />
			<NewsCounter count={newsState.total} />

			<FlatList
				data={newsState.list}
				keyExtractor={(item) => item.id.toString()}
				renderItem={({ item }) => (
					<NewsCard
						id={item.id}
						date={item.dhCriacao}
						title={item.lead}
						image={{ uri: item.fotoCapa }}
						category={item.categorias.map((c) => c.nome).join(", ")}
					/>
				)}
				contentContainerStyle={{ paddingBottom: 20 }}
				refreshControl={<RefreshControl refreshing={newsState.isPending} onRefresh={newsState.handleRefresh} />}
				onEndReached={newsState.handleEndReached}
				onEndReachedThreshold={0.5}
			/>
		</FullScreen>
	)
}

export default NewsHomeView
