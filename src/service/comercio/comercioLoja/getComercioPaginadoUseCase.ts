import { PIPagination } from "@/types/interfaces/base"
import { HttpClient } from "@/types/interfaces/HttpClient"

export interface Comercio {
  nome: string
  descricao: string
  numeroWhatsApp: string
  ordemHome: number
  extensaoCapa: any
  fotoCapa: string
  isActive: boolean
  enderecoId: number
  enderecoCompleto: string
  tipoComercioId: number
  tipoComercioNome: string
  categorias: number[]
  key: string
  id: string
  isNew: boolean
}

interface getComercioPaginadoUseCaseParams {
  pageSize?: number
  page?: number
}

export function getComercioPaginadoUseCase(httpClient: HttpClient) {
  async function exec(params: getComercioPaginadoUseCaseParams = { pageSize: 15, page: 1 }) {
    const response = await httpClient.request<PIPagination<Comercio>>({
      url: "/Comercio/GetFiltered",
      params,
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }

  return { exec }
}
