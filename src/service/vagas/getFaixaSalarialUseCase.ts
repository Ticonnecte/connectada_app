import { PIList } from "@/types/interfaces/base"
import { HttpClient } from "@/types/interfaces/HttpClient"

export function getFaixaSalarialUseCase(httpClient: HttpClient) {
  async function exec() {
    const response = await httpClient.request<PIList[]>({
      url: "/OfertaVaga/GetAllFaixaSalarial",
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }

  return { exec }
}
