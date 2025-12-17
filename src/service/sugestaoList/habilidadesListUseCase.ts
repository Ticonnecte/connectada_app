import { HttpClient } from "@/types/interfaces/HttpClient"

export type habilidadesList = string[]

export function habilidadesListUseCase(httpClient: HttpClient) {
  async function exec(termo: string, limite: number) {
    const response = await httpClient.request<habilidadesList>({
      url: `/OfertaVaga/SugerirHabilidades?termo=${termo}&limite=${limite}`,
    })
    if (!response.sucesso) throw new Error(response.mensagem)
    console.log(response.data)
    return response.data
  }
  return { exec }
}
