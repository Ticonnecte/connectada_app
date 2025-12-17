import { sessionLocalStorage } from "@/infra/localStorage/sessionLocalStorage"
import useSessionStore from "@/store/session"
import { AuthResponse } from "@/types/interfaces/configs"
import { HttpClient } from "@/types/interfaces/HttpClient"

export interface registerParams {
  nome: string
  sobrenome: string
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

export function registerUseCase(httpClient: HttpClient) {
  async function exec(data: registerParams) {
    const response = await httpClient.request<AuthResponse>({
      url: "/Cidadao/Post",
      method: "post",
      data: data,
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }
  return { exec }
}
