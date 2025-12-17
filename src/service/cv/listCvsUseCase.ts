import { HttpClient } from "@/types/interfaces/HttpClient"

export interface listCV {
  data: Cvs[]
  page: number
  totalRows: number
  pageSize: number
  tipoPaginacao: number
}

export interface Cvs {
  nome: string
  experiencia: string
  funcao: string
  setorMercado: string
  key: number
  id: number
  isNew: boolean
}

export function listCvsUseCase(httpClient: HttpClient) {
  async function exec(data: { pageSize: number; page: number; search: string }) {
    //TODO FAZER O FILTRO FUNCIONAR

    const response = await httpClient.request<listCV>({
      url: "/CV/GetFiltered",
      params: data,
    })
    if (!response.sucesso) throw new Error(response.mensagem)
    return response.data
  }
  return { exec }
}
