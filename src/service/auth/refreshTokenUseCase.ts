import { sessionLocalStorage } from "@/infra/localStorage/sessionLocalStorage"
import useSessionStore from "@/store/session"
import { AuthResponse } from "@/types/interfaces/configs"
import { HttpClient } from "@/types/interfaces/HttpClient"

interface refreshTokenUseCaseParams {
  refresh_token: string
  device_id: string
}

export function refreshTokenUseCase(httpClient: HttpClient) {
  const { setSession } = useSessionStore()

  async function exec(params: refreshTokenUseCaseParams) {
    const body = { ...params, grant_type: "refresh_token" }

    console.log("refreshTokenUseCase", body)

    const response = await httpClient.request<AuthResponse>({
      url: "/token",
      method: "post",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      data: body,
    })

    if (!response.sucesso) throw new Error(response.mensagem)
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

    return response.data
  }

  return { exec }
}
