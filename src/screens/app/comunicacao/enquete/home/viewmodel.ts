import { useInfinitePagination } from "@/hooks/useInfinitePagination"
import { queryKeys } from "@/lib/react-query"
import { listEnqueteVigentesUseCase } from "@/service/enquete/listEnquetesVigentesUseCase"
import { useNavigation } from "@react-navigation/native"
import { useEffect } from "react"

interface Props {
	listEnqueteVigentesUseCase: ReturnType<typeof listEnqueteVigentesUseCase>
}

export function useEnquetesViewModel({ listEnqueteVigentesUseCase }: Props) {
	const { navigate } = useNavigation()

	function handleSendToQuestion(id: number) {
		navigate("EnquetesQuestions", { id })
	}

	function goToEnqueteApuracao(id: number) {
		navigate("EnqueteApuracao", { id })
	}

	const enquestesState = useInfinitePagination({
		queryKey: [queryKeys.listEnquetesVigentes],
		queryFn: async ({ page, limit }) => {
			const response = await listEnqueteVigentesUseCase.exec({
				pageSize: limit,
				page: page,
			})

			return {
				data: response.data,
				nextPage: page + 1,
				totalPages: Math.ceil(response.totalRows / limit),
				totalItems: response.totalRows,
			}
		},
	})

	return { enquestesState, handleSendToQuestion, goToEnqueteApuracao }
}
