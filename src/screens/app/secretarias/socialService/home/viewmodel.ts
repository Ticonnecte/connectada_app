import { useNavigation } from "@react-navigation/native"

export function useSocialServiceViewModel() {
  const { navigate } = useNavigation()

  function handleSendToReception() {
    // navigate("")
  }

  function handleSendToSocialAgent() {
    // navigate("")
  }

  function handleSendToCaps() {
    // navigate("")
  }

  function handleSendToCras() {
    // navigate("")
  }

  function handleSendToPrograms() {
    // navigate("")
  }

  return { handleSendToReception, handleSendToSocialAgent, handleSendToCaps, handleSendToCras, handleSendToPrograms }
}
