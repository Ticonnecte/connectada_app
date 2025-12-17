import { HttpClient } from "@/types/interfaces/HttpClient"

export interface getVaga {
  horarioInicio: string
  horarioFinal: string
  enderecoId: number
  enderecoCompleto: string
  setorMercado: string
  competenciaList: string[]
  habilidadeList: string[]
  nomeEmpresa: string
  experienciaMin: number
  funcao: string
  faixaSalarialId: number
  faixaSalarialValorMin: number
  faixaSalarialValorMax: number
  statusEnum: OfertaVagaStatusEnum
  statusEnumNome: string
  key: number
  id: number
  isNew: boolean
}

enum OfertaVagaStatusEnum {
  aberta = 1,
  fechada = 2,
}

export function getOneVagaUseCase(httpClient: HttpClient) {
  async function exec(id: number | undefined) {
    const response = await httpClient.request<getVaga>({
      url: `/OfertaVaga/GetOne?id=${id}`,
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }

  return { exec }
}
