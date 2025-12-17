import { PIList, PIPagination } from "@/types/interfaces/base"
import { HttpClient } from "@/types/interfaces/HttpClient"
import { EnumApiToInputSelectData } from "@/utils/format/enumApi"

export type GetCategoriasResponse = Categoria[]

interface Categoria {
  value: number,
  text: string,
  group: string,
}


export function getCategoriasComercioUseCase(httpClient: HttpClient) {
  async function exec({ params }: { params: { tipoComercioKey: number } }) {
    const response = await httpClient.request<GetCategoriasResponse>({
      url: "/TipoComercio/GetCategorias",
      params,
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }

  return { exec }
}
