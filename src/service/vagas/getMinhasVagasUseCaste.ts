import { HttpClient } from "@/types/interfaces/HttpClient"

export interface vagasBaseDto {
  nomeEmpresa: string
  experienciaMin: number
  funcao: string
  faixaSalarialId: number
  faixaSalarialValorMin: number
  faixaSalarialValorMax: number
  statusEnum: number
  statusEnumNome: string
  key: number
  id: number
  isNew: boolean
}

export function getMinhasVagasUseCase(httpClient: HttpClient) {
  async function exec() {
    const response = await httpClient.request<vagasBaseDto[]>({
      url: "/OfertaVaga/MinhasVagas",
    })
    if (!response.sucesso) throw new Error(response.mensagem)
    return response.data
  }
  return { exec }
}
