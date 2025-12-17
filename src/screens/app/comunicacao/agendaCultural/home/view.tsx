import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { FileUser, BriefcaseBusiness } from "lucide-react-native"
import { CardContainer, CardImage, CardRow, CardText, CardTitle, Container } from "./styles"
import { useAgendaCulturalViewModel } from "./viewmodel"
import React from "react"
import { DefaultCard } from "@/screens/app/secretarias/components/defaultCard"
import { CommerceCard } from "@/components/commerce/commerceCard"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import { useTheme } from "styled-components/native"
import { FlatList, RefreshControl } from "react-native-gesture-handler"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"

export function AgendaCulturalView(props: ReturnType<typeof useAgendaCulturalViewModel>) {
	const { agendaCulturalState, goToAgendaCulturalDetail } = props

	const { COLORS } = useTheme()

	return (
		<FullScreen>
			<Container>
				<FlatList
					data={agendaCulturalState.list}
					keyExtractor={(item) => item.id.toString()}
					renderItem={({ item }) => (
						<CardContainer onPress={() => goToAgendaCulturalDetail(item.id)}>
							<CardImage source={{ uri: item.imagemUrl }} />
							<CardTitle>{item.titulo}</CardTitle>
							<CardRow>
								<MaterialCommunityIcons name="calendar-month" size={20} />
								<CardText>{format(new Date(item.dhEventoInicio), "d 'de' MMMM 'às' HH:mm", { locale: ptBR })}</CardText>
							</CardRow>
						</CardContainer>
					)}
					contentContainerStyle={{ paddingBottom: 20, gap: 12 }}
					refreshControl={
						<RefreshControl
							refreshing={agendaCulturalState.isPending || agendaCulturalState.isFetchingNextPage}
							onRefresh={agendaCulturalState.handleRefresh}
						/>
					}
					onEndReached={agendaCulturalState.handleEndReached}
					onEndReachedThreshold={0.5}
				/>
			</Container>
		</FullScreen>
	)
}
