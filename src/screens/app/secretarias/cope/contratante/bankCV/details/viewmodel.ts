import { queryKeys } from "@/lib/react-query"
import { getCv, getOneCvUseCase } from "@/service/cv/getOneCvUseCase"
import { useNavigation } from "@react-navigation/native"
import { useQuery } from "@tanstack/react-query"

interface useBankCvDetailsViewModelProps {
  getOneCvUseCase: ReturnType<typeof getOneCvUseCase>
  id: number
}

export function useBankCvDetailsViewModel({ getOneCvUseCase, id }: useBankCvDetailsViewModelProps) {
  const { navigate } = useNavigation()

  const {
    data: cv,
    isFetching,
    error,
  } = useQuery<getCv>({
    queryKey: [queryKeys.getOneCv, id],
    queryFn: async () => {
      console.log("Buscando dados do CV com ID:", id)
      try {
        return await getOneCvUseCase.exec(id)
      } catch (err) {
        console.error("Erro ao buscar dados da CV:", err)
        throw err
      }
    },
    enabled: !!id, // Garantir que só vai buscar se vagaId estiver definido
  })

  return { cv, isFetching, error }
}
