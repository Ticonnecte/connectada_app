import { useAppStartupData } from "@/contexts/appStartupData/appStartupDataContext"
import { SecretariaMenuListGetOne } from "@/service/secretaria/getOneSecretariaUseCase"
import { SecretariaRotaTipoEnum } from "@/types/enums/rotaTipos"
import { useNavigation } from "@react-navigation/native"
import { Linking } from "react-native"

export function useAllSecretariatsViewModel() {
  const { navigate } = useNavigation()

  const { secretarias } = useAppStartupData()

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
  return { secretarias, sentToPage }
}
