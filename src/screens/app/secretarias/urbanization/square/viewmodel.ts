import { useNavigation } from "@react-navigation/native"

export function useSquareViewModel() {
  const { navigate } = useNavigation()

  function handleSendToSquareSearch() {
    // navigate("")
  }

  function handleSendToMaintenance() {
    // navigate("")
  }

  function handleSendToCleaning() {
    // navigate("")
  }
  function handleSendToSafety() {
    // navigate("")
  }

  return {
    handleSendToSquareSearch,
    handleSendToMaintenance,
    handleSendToCleaning,
    handleSendToSafety,
  }
}
