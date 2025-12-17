import { queryKeys } from "@/lib/react-query"
import {
  getOneSecretariaUseCase,
  Secretaria,
  SecretariaMenuListGetOne,
} from "@/service/secretaria/getOneSecretariaUseCase"
import { SecretariaRotaTipoEnum } from "@/types/enums/rotaTipos"
import { useNavigation } from "@react-navigation/native"
import { useQuery } from "@tanstack/react-query"
import { Linking } from "react-native"

interface useBlankViewModelProps {
  id: string
  getOneSecretariaUseCase: ReturnType<typeof getOneSecretariaUseCase>
}

export function useBlankViewModel({ getOneSecretariaUseCase, id }: useBlankViewModelProps) {
  const { navigate } = useNavigation()

  const {
    data: secretaria,
    isFetching,
    error,
  } = useQuery<Secretaria>({
    queryKey: [queryKeys.getOneSecretaria, id],
    queryFn: async () => {
      console.log("Buscando dados da secretaria com ID:", id)
      try {
        return await getOneSecretariaUseCase.exec(id)
      } catch (err) {
        console.error("Erro ao buscar dados da secretaria:", err)
        throw err
      }
    },
    enabled: !!id, // Garantir que só vai buscar se vagaId estiver definido
  })

  function sentToPage(SecretariaMenuItem: SecretariaMenuListGetOne) {
    switch (SecretariaMenuItem.rotaTipoEnum) {
      case SecretariaRotaTipoEnum.LinkInterno:
        navigate(SecretariaMenuItem.path as any)
        break
      case SecretariaRotaTipoEnum.LinkExterno:
        Linking.openURL(SecretariaMenuItem.path).catch((err) => console.error("Erro ao abrir o link:", err))
        break
      default:
        console.error("rota invalida")
        break
    }
  }

  return { secretaria, sentToPage, id }
}
