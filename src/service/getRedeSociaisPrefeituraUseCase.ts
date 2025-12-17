import { redeSociasPrefeitura } from "@/contexts/appStartupData/types"
import { HttpClient } from "@/types/interfaces/HttpClient"

export function getRedeSociaisPrefeituraUseCase(httpClient: HttpClient) {
  async function exec(): Promise<redeSociasPrefeitura> {
    const response = await httpClient.request<redeSociasPrefeitura>({
      url: "/Prefeitura/GetRedesSociais",
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }

  return { exec }
}
