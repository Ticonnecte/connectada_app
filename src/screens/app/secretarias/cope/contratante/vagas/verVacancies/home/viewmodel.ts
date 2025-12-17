import { queryKeys } from "@/lib/react-query"
import { getMinhasVagasUseCase } from "@/service/vagas/getMinhasVagasUseCaste"
import { useNavigation } from "@react-navigation/native"
import { useQuery } from "@tanstack/react-query"
import { useState } from "react"

interface useMyVacanciesViewModelProps {
  getMinhasVagasUseCase: ReturnType<typeof getMinhasVagasUseCase>
}

export function useMyVacanciesViewModel({ getMinhasVagasUseCase }: useMyVacanciesViewModelProps) {
  const { navigate } = useNavigation()

  const [searchInput, setSearchInput] = useState("")

  const {
    data: minhasVagas,
    isFetching,
    error,
  } = useQuery({
    queryKey: [queryKeys.listMinhasVagas],
    queryFn: async () => {
      return await getMinhasVagasUseCase.exec()
    },
  })

  function handleSendToVacanciesDetails(id: number) {
    navigate("MyVacanciesDetails", { id })
  }

  return { handleSendToVacanciesDetails, searchInput, setSearchInput, minhasVagas }
}
