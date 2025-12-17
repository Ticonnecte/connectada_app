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
  dhCriacao: Date
  fotoCapa: string
  categorias: categorias[]
  key: string
  id: number
  isNew: true
}

export interface categorias {
  nome: string
  cor: number
  corNome: string
  iconeNome: string
  key: number
  id: number
  isNew: boolean
}

export function useNewsService(httpClient: HttpClient) {
  async function getAllNews(data: { pageSize: number; page: number }) {
    const response = await httpClient.request<getAllNewsResponse>({
      url: "/Noticia/GetFiltered",
      params: data,
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }

  return { getAllNews }
}
