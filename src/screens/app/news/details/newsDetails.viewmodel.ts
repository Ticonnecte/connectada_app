import { useNavigation } from "@react-navigation/native"

export function useNewsDetailsViewModel() {
  const { navigate } = useNavigation()

  function handleSendToNewsPage() {
    navigate("News")
  }

  return { handleSendToNewsPage }
}
