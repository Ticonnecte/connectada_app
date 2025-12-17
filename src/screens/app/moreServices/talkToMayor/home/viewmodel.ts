import { queryKeys } from "@/lib/react-query"
import { getAllPreConfigUseCase, PreConfigList } from "@/service/dialogo/getAllPreConfigUseCase"
import { listAllSecretariasUseCase } from "@/service/secretaria/listAllSecretariasUseCase"
import { EnumApiToInputSelectData } from "@/utils/format/enumApi"
import { useNavigation } from "@react-navigation/native"
import { useQuery } from "@tanstack/react-query"

export interface useMayorViewModelProps {
	getAllPreConfigUseCase: ReturnType<typeof getAllPreConfigUseCase>
}

export function useMayorViewModel({ getAllPreConfigUseCase }: useMayorViewModelProps) {
	const { navigate } = useNavigation()

	function handleSendToMyDialogues() {
		navigate("MyDialogues")
	}
	function handleSendToCreateDialogue(id: number) {
		navigate("CreateDialogue", { id })
	}

	const {
		data: PreConfigs,
		isFetching,
		error,
	} = useQuery<PreConfigList>({
		queryKey: [queryKeys.getAllPreConfig],
		queryFn: async () => {
			try {
				const response = await getAllPreConfigUseCase.exec()
				return response
			} catch (err) {
				console.error("Erro ao buscar vagas em aberto: ", err)
				throw err
			}
		},
	})

	// const dialogues = [
	//   { id: 0, titulo: "Personalizado" },
	//   { id: 1, titulo: "Buraco na Rua" },
	//   { id: 2, titulo: "Falta da Iluminação" },
	//   { id: 3, titulo: "Som Alto" },
	//   { id: 4, titulo: "Furto" },
	//   { id: 5, titulo: "Acidente de Trânsito" },
	//   { id: 6, titulo: "Falta de Acessibilidade" },
	//   { id: 7, titulo: "Falta de Água" },
	//   { id: 8, titulo: "Violência" },
	// ]

	return { handleSendToCreateDialogue, handleSendToMyDialogues, PreConfigs }
}
