import { HttpClient } from "@/types/interfaces/HttpClient"

interface editVagaUseCaseParams {
  key: number
  nomeEmpresa: string
  experienciaMin?: number
  funcao: string
  faixaSalarialId: number
  horarioInicio: string
  horarioFinal: string
  setorMercado: string
  enderecoId: number
  competenciaList: string[]
  habilidadeList: string[]
}

interface editVagaUseCaseResponse {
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
  statusEnum: number
  statusEnumNome: string
  key: number
  id: number
}

export function editVagaUseCase(httpClient: HttpClient) {
  async function exec(data: editVagaUseCaseParams) {
    console.log("A Data que nos esperamos é: ", data)
    const response = await httpClient.request<editVagaUseCaseResponse>({
      url: "/OfertaVaga/Put",
      data: data,
      method: "put",
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }

  return { exec }
}
