import { HttpClient } from "@/types/interfaces/HttpClient"

export interface dialogues {
  titulo: string
  dialogoStatusEnumNome: string
  imagemUrl: string
  key: string
  id: string
  isNew: boolean
}

export function ListDialogueUseCase(httpClient: HttpClient) {
  async function exec(params: { pageSize: number; page: number }) {
    const response = await httpClient.request<dialogues[]>({
      url: "/Dialogo/MeusDialogos",
      params,
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }

  return { exec }
}
