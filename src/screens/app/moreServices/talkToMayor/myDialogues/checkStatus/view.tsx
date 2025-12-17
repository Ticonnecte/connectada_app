import { ActivityIndicator, FlatList, Text } from "react-native"
import FullScreen from "@/components/fullscreen"
import { Container, Title, TitleContainer } from "./styles"
import { CheckStatusCard } from "./components/checkStatusCard"
import { useTheme } from "styled-components/native"

// export function CheckStatusView(props: ReturnType<typeof useCheckStatusViewModel>) {
//   const { CheckStatusList, status } = props
//   return (
//     <FullScreen>
//       <Container>
//         <TitleContainer>
//           <Title>Status: {status}</Title>
//         </TitleContainer>

//         <FlatList
//           data={CheckStatusList}
//           renderItem={({ item }) => (
//             <CheckStatusCard date={item.date} desc={item.desc} title={item.title} key={item.id} />
//           )}
//         />
//       </Container>
//     </FullScreen>
//   )
// }

interface HistoryViewProps {
	viewModel: ReturnType<typeof import("./viewmodel").default>
}

export function CheckStatusView({ viewModel }: HistoryViewProps) {
	const { historyData, historicoList: history, isFetching: isLoading, error } = viewModel
	const { COLORS } = useTheme()

	return (
		<FullScreen>
			<Container>
				<TitleContainer>
					<Title>Status: {historyData?.dialogoStatusEnumNome.replace(/_/g, " ")}</Title>
				</TitleContainer>

				{isLoading ? (
					<ActivityIndicator size="large" color={COLORS.PRIMARY_DARK} />
				) : error ? (
					<Text>Erro ao Carregar Histórico</Text>
				) : (
					<FlatList
						data={history}
						keyExtractor={(item) => `${item.dialogoId}-${item.sequenciaIndex}`}
						renderItem={({ item }) => {
							const formattedDate = new Date(item.dhTransicao).toLocaleDateString("pt-BR", {
								day: "2-digit",
								month: "2-digit",
								year: "numeric",
							})
							const formattedTime = new Date(item.dhTransicao).toLocaleTimeString("pt-BR", {
								hour: "2-digit",
								minute: "2-digit",
							})

							return (
								<CheckStatusCard
									date={`${formattedDate} às ${formattedTime}`}
									desc={item.descricao}
									title={item.statusEnumNome.replace(/_/g, " ")}
								/>
							)
						}}
					/>
				)}
			</Container>
		</FullScreen>
	)
}
