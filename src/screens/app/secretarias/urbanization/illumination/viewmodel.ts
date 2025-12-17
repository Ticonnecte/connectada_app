import { useNavigation } from "@react-navigation/native"

export function useIlluminationViewModel() {
  const { navigate } = useNavigation()

  function handleSendToLightingRequest() {
    // navigate("")
  }

  function handleSendToMaintenance() {
    // navigate("")
  }

  return {
    handleSendToLightingRequest,
    handleSendToMaintenance,
  }
}
