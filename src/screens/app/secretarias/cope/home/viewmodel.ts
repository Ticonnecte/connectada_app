import { useNavigation } from "@react-navigation/native"

export function useCopeViewModel() {
  const { navigate } = useNavigation()

  function handleSendToWantHire() {
    navigate("Hire")
  }

  function handleSendToWantWork() {
    navigate("Work")
  }

  return { handleSendToWantHire, handleSendToWantWork }
}
