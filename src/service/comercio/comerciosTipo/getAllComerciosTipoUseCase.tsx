import { PIList, PIPagination } from "@/types/interfaces/base"
import { HttpClient } from "@/types/interfaces/HttpClient"
import { EnumApiToInputSelectData } from "@/utils/format/enumApi"

export interface ComerciosTipo {
  nome: string
  ordemHome: number
  iconeNome: string
  isActive: boolean
  categorias: Categoria[]
  key: number
  id: number
  isNew: boolean
}

export interface Categoria {
  nome: string
  id: number
}

interface getAllComerciosTipoUseCaseParams {
  pageSize?: number
  page?: number
}

export function getAllComerciosTipoUseCase(httpClient: HttpClient) {
  async function exec(params: getAllComerciosTipoUseCaseParams = { pageSize: 15, page: 1 }) {
    const response = await httpClient.request<PIPagination<ComerciosTipo>>({
      url: "/TipoComercio/GetFiltered",
      params,
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }

  return { exec }
}
