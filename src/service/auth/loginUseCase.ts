import { useNotification } from "@/contexts/notification"
import { sessionLocalStorage } from "@/infra/localStorage/sessionLocalStorage"
import useSessionStore from "@/store/session"
import { AuthResponse } from "@/types/interfaces/configs"
import { HttpClient } from "@/types/interfaces/HttpClient"
import { useNavigation } from "@react-navigation/native"

export interface registerParams {
  telefone: string
  email: string
  password: string
  tenantId: number
  bairroId: number
}

export interface registerResponse {
  key: number
  pessoaKey: number
}

export function loginUseCase(httpClient: HttpClient) {
  const { setSession, logout: logoutSession } = useSessionStore()

  async function login(email: string, password: string) {
    const { device } = await sessionLocalStorage.getSession()

    const response = await httpClient.request<AuthResponse>({
      url: "/token",
      method: "post",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      data: {
        username: email,
        password: password,
        tenant: "http://vertentedolerio.connectada.gov.br",
        grant_type: "password",
        device_id: device.device_id,
        device_type: "mobile",
      },
    })

    if (!response.sucesso) throw new Error(response.errorCode)
    const data = response.data
    const session = {
      id: data.id,
      nome: data.nome,
      sobrenome: data.sobrenome,
      email: data.email,
      telefone: data.telefone,
      rg: data.rg,
      cpf: data.cpf,
      orgaoExpedidor: data.orgaoExpedidor,
      bairroId: data.bairroId,
      bairroNome: data.bairroNome,

      userName: data.userName,
      token: data.access_token,
      refreshToken: data.refresh_token,
    }
    setSession(session)

    await sessionLocalStorage.setSession(session)

    return
  }

  // function logout() {
  //   logoutSession()
  //   useServiceLocalStorage.clearSession()
  // }

  async function register(data: registerParams) {
    const response = await httpClient.request<AuthResponse>({
      url: "/Cidadao/Post",
      method: "post",
      data: data,
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }

  return { login, register }
}
