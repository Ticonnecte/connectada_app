import FullScreen from "@/components/fullscreen"
import NewsCard from "@/components/NewsComponents/NewsCard/NewsCard"
import NewsCounter from "@/components/NewsComponents/NewsCounter/NewsCounter"
import { FlatList } from "react-native"
import { SearchBar } from "react-native-screens"
import useInfoViewModel from "./viewmodel"
import { NewsCounterContainer, NewsCounterText } from "@/components/NewsComponents/NewsCounter/styles"
import { Newspaper } from "lucide-react-native"
import InfoCard from "../components/InfoCard"

interface InfoHomeViewProps {
	viewModel: ReturnType<typeof useInfoViewModel>
}

export function InfoHomeView({ viewModel }: InfoHomeViewProps) {
	const { search, info } = viewModel

	return (
		<FullScreen>
			{/* <SearchBar searchText={search.value} onChangeSearchText={search.set} /> */}
			<NewsCounterContainer>
				<Newspaper size={24} color="black" />
				<NewsCounterText>{info.length} Informações(s)</NewsCounterText>
			</NewsCounterContainer>

			<FlatList
				data={info}
				keyExtractor={(item) => item.id.toString()}
				renderItem={({ item }) => <InfoCard id={item.id} title={item.lead} image={{ uri: item.fotoCapa }} />}
				contentContainerStyle={{ paddingBottom: 20 }}
			/>
		</FullScreen>
	)
}

export default InfoHomeView
