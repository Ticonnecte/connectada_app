import { useNavigation } from "@react-navigation/native"
import { Linking } from "react-native"

export function useMoreServicesViewModel() {
  const { navigate } = useNavigation()

  function handleSendToTalkToMayor() {
    navigate("TalkToMayor")
  }
  function handleSendToTjPe() {
    const url = "https://portal.tjpe.jus.br"
    Linking.openURL(url)
  }

  function handleSendToPrefecture() {
    const url = "https://paulista.pe.gov.br/2024/dinamico/"
    Linking.openURL(url)
  }

  function handleSendToTre() {
    const url = "https://www.tre-pe.jus.br"
    Linking.openURL(url)
  }

  return { handleSendToTre, handleSendToTalkToMayor, handleSendToTjPe, handleSendToPrefecture }
}
