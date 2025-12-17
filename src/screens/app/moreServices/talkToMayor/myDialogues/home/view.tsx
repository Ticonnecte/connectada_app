import FullScreen from "@/components/fullscreen"
import SearchBarNews from "@/screens/app/news/home/components/searchBarNews"
import { Container, DialoguesContainer } from "./styles"
import useListDialoguesViewModel from "./viewmodel"
import React from "react"
import { ActivityIndicator, FlatList, Text } from "react-native"
import { DialogueCard } from "./components/dialogueCard"
import { useTheme } from "styled-components/native"

// export function ListDialoguesView(props: ReturnType<typeof useListDialoguesViewModel>) {
//   const { DialogueList, handleSendToStatus } = props
//   return (
//     <FullScreen type="ScrowView">
//       <Container>
//         {DialogueList.map((item) => (
//           <DialogueCard
//             id={item.id}
//             image={{ uri: item.image }}
//             label={item.label}
//             status={item.status}
//             onPress={() => {
//               handleSendToStatus(item.id)
//             }}
//           />
//         ))}
//       </Container>
//     </FullScreen>
//   )
// }

interface DialoguesViewProps {
	viewModel: ReturnType<typeof useListDialoguesViewModel>
}
export function ListDialoguesView({ viewModel }: DialoguesViewProps) {
	const { DialogueList: dialogues, isFetching: isLoading, error, handleSendToStatus } = viewModel

	const { COLORS } = useTheme()

	return (
		<FullScreen isLoadingPage={isLoading}>
			<Container>
				{isLoading ? (
					<ActivityIndicator size="large" color={COLORS.PRIMARY_DARK} />
				) : dialogues.length <= 0 ? (
					<Text>Você ainda não possui diálogos.</Text>
				) : (
					<FlatList
						contentContainerStyle={{ gap: 18 }}
						numColumns={2}
						data={dialogues}
						keyExtractor={(item) => item.id.toString()}
						renderItem={({ item }) => (
							<DialoguesContainer>
								<DialogueCard
									image={{ uri: item.imagemUrl }}
									label={item.titulo}
									status={item.dialogoStatusEnumNome.replace(/_/g, " ")}
									onPress={() => {
										handleSendToStatus(item.id)
									}}
								/>
							</DialoguesContainer>
						)}
					/>
				)}
			</Container>
		</FullScreen>
	)
}
