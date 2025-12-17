import { useNavigation } from "@react-navigation/native"

export function useConfigurationsViewModel() {
  const { navigate } = useNavigation()

  function handleSendToNotifications() {
    navigate("Notifications")
  }

  function handleSendToAccount() {
    navigate("Account")
  }

  function handleSendToChangePassword() {
    navigate("ChangePassword");
  }

  return {
    handleSendToNotifications,
    handleSendToAccount,
    handleSendToChangePassword
  }
}
