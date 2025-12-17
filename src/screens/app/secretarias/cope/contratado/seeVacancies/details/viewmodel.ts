import { useNavigation } from "@react-navigation/native"
import { HttpClient } from "@/types/interfaces/HttpClient"
import { getOneVagaUseCase, getVaga } from "@/service/vagas/getOneVagaUseCase"
import { useQuery } from "@tanstack/react-query"
import { queryKeys } from "@/lib/react-query"

interface useSeeVacanciesDetailsViewModelProps {
  getOneVagaUseCase: ReturnType<typeof getOneVagaUseCase>
  id: number
}

export function useSeeVacanciesDetailsViewModel({ getOneVagaUseCase, id }: useSeeVacanciesDetailsViewModelProps) {
  const { navigate } = useNavigation()
  const { exec } = getOneVagaUseCase

  const {
    data: vaga,
    isFetching,
    error,
  } = useQuery<getVaga>({
    queryKey: [queryKeys.seeVacanciesDetails, id],
    queryFn: async () => {
      console.log("Buscando dados para a vaga com ID:", id)
      try {
        return await exec(id)
      } catch (err) {
        console.error("Erro ao buscar dados da vaga:", err)
        throw err
      }
    },
    enabled: !!id, // Garantir que só vai buscar se vagaId estiver definido
  })

  //TODO Fazer o Meet das Vagas

  function handleSubmit() {
    return
  }

  return { vaga, isFetching, error, handleSubmit }
}
