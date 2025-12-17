import { HttpClient } from "@/types/interfaces/HttpClient"

export type PreConfigList = PreConfig[]

export interface PreConfig {
  nome: string
  iconeNome: string
  tituloPadrao: string
  assuntoDialogoEnum: number
  assuntoDialogoEnumNome: string
  secretariaId: string
  key: number
  id: number
  isNew: boolean
}

export function getAllPreConfigUseCase(httpClient: HttpClient) {
  async function exec() {
    const response = await httpClient.request<PreConfigList>({
      url: "/DialogoPreConfig/GetAll",
      method: "get",
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }
  return { exec }
}
