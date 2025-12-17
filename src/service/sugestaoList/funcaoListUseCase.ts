import { HttpClient } from "@/types/interfaces/HttpClient"

export type funcoesList = string[]

export function funcoesListUseCase(httpClient: HttpClient) {
  async function exec(termo: string, limite: number) {
    const response = await httpClient.request<funcoesList>({
      url: `/OfertaVaga/SugerirFuncoes?termo=${termo}&limite=${limite}`,
    })
    if (!response.sucesso) throw new Error(response.mensagem)
    console.log(response.data)
    return response.data
  }
  return { exec }
}
