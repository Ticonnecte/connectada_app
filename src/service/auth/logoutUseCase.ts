import { sessionLocalStorage } from "@/infra/localStorage/sessionLocalStorage"
import useSessionStore from "@/store/session"
import { AuthResponse } from "@/types/interfaces/configs"
import { HttpClient } from "@/types/interfaces/HttpClient"

export function logoutUseCase() {
  const { logout: logoutSession } = useSessionStore()

  function exec() {
    logoutSession()
    sessionLocalStorage.clearSession()
  }

  return { exec }
}
