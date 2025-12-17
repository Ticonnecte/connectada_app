import { queryKeys } from "@/lib/react-query"
import { getAllComerciosTipoUseCase } from "@/service/comercio/comerciosTipo/getAllComerciosTipoUseCase"
import { useNavigation } from "@react-navigation/native"
import { useQuery } from "@tanstack/react-query"

interface CormecioHomeViewModelProps {
	getAllComerciosTipoUseCase: ReturnType<typeof getAllComerciosTipoUseCase>
}
const mockData = [
	{
		nome: "Alimentação",
		ordemHome: 1,
		iconeNome: "Accessibility",
		isActive: true,
		key: 1,
		id: 101,
		isNew: false,
		categorias: [
			{
				nome: "Restaurante",
				tipoId: 101,
				key: 11,
				id: 1001,
				isNew: false,
			},
			{
				nome: "Lanchonete",
				tipoId: 101,
				key: 12,
				id: 1002,
				isNew: false,
			},
		],
	},
	{
		nome: "Serviços",
		ordemHome: 2,
		iconeNome: "Accessibility",
		isActive: true,
		key: 2,
		id: 102,
		isNew: true,
		categorias: [
			{
				nome: "Barbearia",
				tipoId: 102,
				key: 21,
				id: 2001,
				isNew: true,
			},
		],
	},
]

export function CormecioHomeViewModel({ getAllComerciosTipoUseCase }: CormecioHomeViewModelProps) {
	const { navigate } = useNavigation()
	const {
		data: comercioTipos = [],
		isFetching,
		error,
	} = useQuery({
		queryKey: [queryKeys.comercioTipoHome], // Considere mudar o nome da chave se for de "comercios"
		queryFn: async () => {
			// return mockData
			const response = await getAllComerciosTipoUseCase.exec({ page: 1, pageSize: 1000 })

			return response.data
		},
	})

	function goToProfileCreate() {
		navigate("CommerceCreateProfile")
	}

	function SendComercioPageType(id: number, name: string) {
		navigate("CommerceLojaHome", { id, name })
	}

	return {
		comercioTipos,
		isLoading: isFetching,
		SendComercioPageType,
		goToProfileCreate,
		error,
	}
}
