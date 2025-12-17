import { useNavigation } from "@react-navigation/native"

export function useAgentsViewModel() {
  const { navigate } = useNavigation()

  function handleSendToResidentialVisit() {
    // navigate("")
  }

  function handleSendToVisitTracking() {
    // navigate("")
  }

  function handleSendToConsultation() {
    // navigate("")
  }

  return {
    handleSendToResidentialVisit,
    handleSendToVisitTracking,
    handleSendToConsultation,
  }
}
