import { HttpClient } from "@/types/interfaces/HttpClient"

export interface atualizarPerfilBody {
  key: number
  nome: string
  sobrenome: string
  cpf: string
  email: string
  telefone: string
  rg: string
  aceitaMsgWhastApp: boolean
  orgaoExpedidor: string
}

export function atualizarPerfilUseCase(httpClient: HttpClient) {
  async function exec(data: atualizarPerfilBody) {
    const response = await httpClient.request({
      url: "/Cidadao/Put",
      method: "put",
      data,
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }

  return { exec }
}
