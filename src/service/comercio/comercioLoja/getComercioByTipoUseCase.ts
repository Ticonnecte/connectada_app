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
  categorias: { id: number; nome: string }[]
  key: string
  id: number
  isNew: boolean
}


interface getComercioByTipoUseCaseParams {
  tipoComercioId?: number
  value: string //TODO fazer o filtro dela funcionar e adicionar paginação
  page: number
  pageSize: number
}

export function getComercioByTipoUseCase(httpClient: HttpClient) {
  async function exec(params: getComercioByTipoUseCaseParams) {
    const response = await httpClient.request<PIPagination<Comercio>>({
      url: "/Comercio/GetFiltered",
      params,
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }

  return { exec }
}
