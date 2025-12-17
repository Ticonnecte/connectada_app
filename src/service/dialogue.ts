import { HttpClient } from "@/types/interfaces/HttpClient"

export interface getAllDialogueResponse {
  data: dialogues[]
  page: number
  totalRows: number
  pageSize: number
  tipoPaginacao: number
}

export interface dialogues {
  titulo: string
  dialogoStatusEnumNome: string
  imagemUrl: string
  key: string
  id: string
  isNew: boolean
}

export function useDialogueService(httpClient: HttpClient) {
  async function ListarDialogo(params: { pageSize: number; page: number }) {
    const response = await httpClient.request<getAllDialogueResponse>({
      url: "/Dialogo/MeusDialogos",
      params,
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }

  return { ListarDialogo }
}
