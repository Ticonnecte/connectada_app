import { useNavigation } from "@react-navigation/native"

export function usePublicRoadsViewModel() {
  const { navigate } = useNavigation()

  function handleSendToRepairs() {
    // navigate("")
  }
  function handleSendToStreetCleaning() {
    // navigate("")
  }
  function handleSendToPaving() {
    // navigate("")
  }
  function handleSendToTreeTrimming() {
    // navigate("")
  }
  function handleSendToDebrisRemoval() {
    // navigate("")
  }

  return {
    handleSendToRepairs,
    handleSendToStreetCleaning,
    handleSendToPaving,
    handleSendToTreeTrimming,
    handleSendToDebrisRemoval,
  }
}
