import { HttpClient } from "@/types/interfaces/HttpClient"

export type competenciaList = string[]

export function competenciasListUseCase(httpClient: HttpClient) {
  async function exec(termo: string, limite: number) {
    const response = await httpClient.request<competenciaList>({
      url: `/OfertaVaga/SugerirCompetencias?termo=${termo}&limite=${limite}`,
    })
    if (!response.sucesso) throw new Error(response.mensagem)
    console.log(response.data)
    return response.data
  }
  return { exec }
}
