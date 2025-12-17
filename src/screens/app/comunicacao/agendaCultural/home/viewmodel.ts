import { useInfinitePagination } from "@/hooks/useInfinitePagination"
import { queryKeys } from "@/lib/react-query"
import { AgendaCultural, agendaCulturalGetFilteredUseCase } from "@/service/agendaCultural/getFilteredUseCase"
import { useNavigation } from "@react-navigation/native"
import { getMockData } from "./mock"

type Props = {
  agendaCulturalGetFilteredUseCase: ReturnType<typeof agendaCulturalGetFilteredUseCase>
}

export function useAgendaCulturalViewModel({
  agendaCulturalGetFilteredUseCase
}: Props) {
  const { navigate } = useNavigation()

  const agendaCulturalState = useInfinitePagination({
    queryKey: [queryKeys.getFilteredAgendaCultural],
    queryFn: async ({ page, limit }) => {
      const response = await agendaCulturalGetFilteredUseCase.exec({
        pageSize: limit,
        page: page,
      })

      // const response = await getMockData()

      return {
        data: response.data,
        nextPage: page + 1,
        totalPages: Math.ceil(response.totalRows / limit),
        totalItems: response.totalRows,
      }
    },
  })

  function goToAgendaCulturalDetail(id: string) {
    navigate("AgendaCulturalDetail", { id })
  }

  return {
    agendaCulturalState,
    goToAgendaCulturalDetail
  }
}
