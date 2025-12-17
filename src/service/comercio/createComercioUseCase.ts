import { PIList, PIPagination } from "@/types/interfaces/base"
import { HttpClient } from "@/types/interfaces/HttpClient"
import { EnumApiToInputSelectData } from "@/utils/format/enumApi"

export interface RequestBody {
  nome: string
  descricao: string
  abreAs: string
  fechaAs: string
  numeroWhatsApp: string
  isActive: boolean
  enderecoId: number
  tipoComercioId: number
  categorias: Categoria[]
  extensaoCapa: string
  fotoCapa: string
}

export interface Categoria {
  key: number
}

export function createComercioUseCase(httpClient: HttpClient) {
  async function exec({ data }: { data: RequestBody }) {
    const response = await httpClient.request<unknown>({
      url: "/Comercio/Post",
      method: "post",
      data,
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }

  return { exec }
}
