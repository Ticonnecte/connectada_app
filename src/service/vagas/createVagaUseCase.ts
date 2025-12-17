import { HttpClient } from "@/types/interfaces/HttpClient"

interface createVagaUseCaseParams {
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

interface createVagaUseCaseResponse {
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

export function createVagaUseCase(httpClient: HttpClient) {
  async function exec(data: createVagaUseCaseParams) {
    console.log("A Data que nos esperamos é: ", data)
    const response = await httpClient.request<createVagaUseCaseResponse>({
      url: "/OfertaVaga/Post",
      data: data,
      method: "post",
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }

  return { exec }
}
