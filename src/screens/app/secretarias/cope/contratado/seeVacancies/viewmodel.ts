import { useNavigation } from "@react-navigation/native"
import { HttpClient } from "@/types/interfaces/HttpClient"
import { vagas, useVagasService } from "@/service/vagas"
import { queryKeys } from "@/lib/react-query"
import { useQuery } from "@tanstack/react-query"
import { useState } from "react"

// export function useSeeVacanciesViewModel() {

// return {}
// }

interface useVacanciesProps {
  httpClient: HttpClient
}

export function useSeeVacanciesViewModel({ httpClient }: useVacanciesProps) {
  const { getAllVacancies } = useVagasService(httpClient)
  const { navigate } = useNavigation()
  const [searchInput, setSearchInput] = useState("")
  const {
    data: VacanciesList = [],
    isFetching,
    error,
  } = useQuery<vagas[]>({
    queryKey: [queryKeys.listVecancies],
    queryFn: async () => {
      try {
        const response = await getAllVacancies()
        return response.data
      } catch (err) {
        console.error("Erro ao buscar vagas em aberto: ", err)
        throw err
      }
    },
  })

  function handleSendToVacanciesDetails(id: number) {
    navigate("SeeVacanciesDetails", { id })
  }
  return {
    VacanciesList,
    isFetching,
    error,
    handleSendToVacanciesDetails,
    searchInput,
    setSearchInput,
  }
}
