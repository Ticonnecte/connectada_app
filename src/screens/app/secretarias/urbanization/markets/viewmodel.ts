import { useNavigation } from "@react-navigation/native"

export function useMarketsViewModel() {
  const { navigate } = useNavigation()

  function handleSendToMarketHours() {
    // navigate("")
  }

  function handleSendToRegistration() {
    // navigate("")
  }
  function handleSendToBoxes() {
    // navigate("")
  }

  return {
    handleSendToMarketHours,
    handleSendToRegistration,
    handleSendToBoxes,
  }
}
