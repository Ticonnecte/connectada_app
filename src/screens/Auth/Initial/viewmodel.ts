import { useNavigation } from "@react-navigation/native"
import { userService } from "."

export default function useInitialViewModel(props: typeof userService) {
  const { getUser } = props

  function name() {
    getUser()
  }

  const navegator = useNavigation()

  function SendToLoginPage() {
    navegator.navigate("Login")
  }

  function SendToRegisterPage() {
    navegator.navigate("RegisterStepOne")
  }

  function SendToLoginAsGuestPage() {
    navegator.navigate("LoginAsGuest")
  }

  return { SendToLoginPage, SendToRegisterPage, SendToLoginAsGuestPage }
}
