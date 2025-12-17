import { useNavigation } from "@react-navigation/native"

export function useUrbanizationViewModel() {
  const { navigate } = useNavigation()

  function handleSendToCemeteries() {
    navigate("Cemetery")
  }

  function handleSendToIllumination() {
    navigate("Illumination")
  }

  function handleSendToMarkets() {
    navigate("Markets")
  }

  function handleSendToSquare() {
     navigate("Square")
  }

  function handleSendToPublicRoads() {
     navigate("PublicRoads")
  }

  return {
    handleSendToPublicRoads,
    handleSendToSquare,
    handleSendToMarkets,
    handleSendToIllumination,
    handleSendToCemeteries,
  }
}
