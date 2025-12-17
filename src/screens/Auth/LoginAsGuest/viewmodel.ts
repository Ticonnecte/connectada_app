import useSessionStore from "@/store/session"

import { useNavigation } from "@react-navigation/native"

export function useLoginAsGuestViewModel() {
  const navigation = useNavigation()
  const { setSessionAsGuest } = useSessionStore()

  const handleGuestLogin = () => {
    setSessionAsGuest()
  }

  const handleNavigateToAuth = () => {
    navigation.navigate("Initial")
  }

  return {
    handleGuestLogin,
    handleNavigateToAuth,
  }
}
