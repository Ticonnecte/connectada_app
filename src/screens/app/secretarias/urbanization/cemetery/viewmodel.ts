import { useNavigation } from "@react-navigation/native"

export function useCemeteryViewModel() {
  const { navigate } = useNavigation()

  function handleSendToSearch() {
    // navigate("")
  }

  function handleSendToBurial() {
    // navigate("")
  }

  function handleSendToTransfer() {
    // navigate("")
  }

  return {
    handleSendToBurial,
    handleSendToTransfer,
    handleSendToSearch,
  }
}
