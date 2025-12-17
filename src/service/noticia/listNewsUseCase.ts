import { HttpClient } from "@/types/interfaces/HttpClient"

export interface getAllNewsResponse {
  data: news[]
  page: number
  totalRows: number
  pageSize: number
  tipoPaginacao: number
}

export interface news {
  lead: string
  conteudo: string
  dhCriacao: string
  autor: string
  dhUltimoUpdate: string
  editor: string
  enviarWhatsApp: boolean
  extensaoCapa: any
  fotoCapa: string
  categorias: Categoria[]
  key: string
  id: string
  isNew: boolean
}

export interface Categoria {
  nome: string
  cor: number
  corNome: string
  descricao: string
  iconeNome: string
  key: number
  id: number
  isNew: boolean
}

export function listNewsUseCase(httpClient: HttpClient) {
  async function exec(data: { pageSize: number; page: number; search: string }) {
    //TODO FAZER O FILTRO FUNCIONAR
    const response = await httpClient.request<getAllNewsResponse>({
      url: "/Noticia/GetFiltered",
      params: data,
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }

  return { exec }
}
