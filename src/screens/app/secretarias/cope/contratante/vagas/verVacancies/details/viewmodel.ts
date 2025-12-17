import { queryKeys } from "@/lib/react-query"
import { getOneVagaUseCase, getVaga } from "@/service/vagas/getOneVagaUseCase"
import { useNavigation } from "@react-navigation/native"
import { useQuery } from "@tanstack/react-query"
import { id } from "date-fns/locale"
import { HandHelping } from "lucide-react-native"

interface useMyVacanciesDetailsViewModelProps {
  getOneVagaUseCase: ReturnType<typeof getOneVagaUseCase>
  id: number
}

export function useMyVacanciesDetailsViewModel({ getOneVagaUseCase, id }: useMyVacanciesDetailsViewModelProps) {
  const { navigate } = useNavigation()

  const { exec } = getOneVagaUseCase

  const {
    data: vaga,
    isFetching,
    error,
  } = useQuery<getVaga>({
    queryKey: [queryKeys.seeVacanciesDetails, id],
    queryFn: async () => {
      console.log("🔍 Buscando dados para a sua vaga com ID:", id)
      try {
        return await exec(id)
      } catch (err) {
        console.error("Erro ao buscar dados da vaga:", err)
        throw err
      }
    },
    enabled: !!id, // Garantir que só vai buscar se vagaId estiver definido
  })

  function handleSendToEditVacancie() {
    navigate("CreateVacanciesStepOne", { id })
  }

  return { vaga, isFetching, error, handleSendToEditVacancie }
}
