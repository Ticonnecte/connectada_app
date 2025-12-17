import { HttpClient } from "@/types/interfaces/HttpClient"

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

export function useNewsDetailsService(httpClient: HttpClient) {
  async function getOneNews(id: string) {
    const response = await httpClient.request<news>({
      url: `/Noticia/GetOne?id=${id}`,
    })

    if (!response.sucesso) {
      throw new Error(response.mensagem)
    }

    return response.data
  }

  return { getOneNews }
}
