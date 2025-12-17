import { ComercioHome } from "@/contexts/comercio/types"
import { PIPagination } from "@/types/interfaces/base"
import { HttpClient } from "@/types/interfaces/HttpClient"

export function getOrdemHomeUseCase(httpClient: HttpClient) {
  async function exec(qntd: number) {
    const response = await httpClient.request<ComercioHome[]>({
      url: `/TipoComercio/GetHome?qtde=${qntd}`,
    })
    if (!response.sucesso) throw new Error(response.mensagem)
    console.log("getOrdemHomeUseCase,TipoComercio", response.data)
    return response.data
  }
  return { exec }
}
