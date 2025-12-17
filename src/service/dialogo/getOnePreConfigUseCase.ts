import { HttpClient } from "@/types/interfaces/HttpClient"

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

export function getOnePreConfigUseCase(httpClient: HttpClient) {
  async function exec(id: number | undefined) {
    const response = await httpClient.request<PreConfig>({
      url: `/DialogoPreConfig/GetOne?id=${id}`,
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }
  return { exec }
}
