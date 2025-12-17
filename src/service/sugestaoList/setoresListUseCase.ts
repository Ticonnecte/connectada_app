import { HttpClient } from "@/types/interfaces/HttpClient"

export type setoresList = string[]

export function setoresListUseCase(httpClient: HttpClient) {
  async function exec(termo: string, limite: number) {
    const response = await httpClient.request<setoresList>({
      url: `/OfertaVaga/SugerirSetores?termo=${termo}&limite=${limite}`,
    })
    if (!response.sucesso) throw new Error(response.mensagem)
    console.log(response.data)
    return response.data.map((text) => ({ label: text, value: text }))
  }
  return { exec }
}
