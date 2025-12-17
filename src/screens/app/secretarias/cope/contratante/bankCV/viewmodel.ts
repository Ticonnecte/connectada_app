import { useInfinitePagination } from "@/hooks/useInfinitePagination"
import { queryKeys } from "@/lib/react-query"
import { listCvsUseCase } from "@/service/cv/listCvsUseCase"
import { useNavigation } from "@react-navigation/native"
import { useState } from "react"

interface useBankCVViewModelProps {
  listCvsUseCase: ReturnType<typeof listCvsUseCase>
}

export function useBankCVViewModel({ listCvsUseCase }: useBankCVViewModelProps) {
  const [search, setSearch] = useState("")

  const cvState = useInfinitePagination({
    initialPageParam: 1,
    queryKey: [queryKeys.listCvs, search],
    queryFn: async ({ page, limit }) => {
      const response = await listCvsUseCase.exec({ page: page, pageSize: limit, search: search })

      return {
        data: response.data,
        nextPage: page + 1,
        totalPages: Math.ceil(response.totalRows / limit),
        totalItems: response.totalRows,
      }
    },
  })

  const { navigate } = useNavigation()
  const [searchInput, setSearchInput] = useState("")

  function handleSendToCvDetails(id: number) {
    navigate("BankCvDetails", { id })
  }

  return { handleSendToCvDetails, searchInput, setSearchInput, cvState, search: { value: search, set: setSearch } }
}
