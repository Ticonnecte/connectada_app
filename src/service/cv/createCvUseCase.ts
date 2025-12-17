import { HttpClient } from "@/types/interfaces/HttpClient"

interface createCvUseCaseParams {
  funcao: string
  setorMercado: string
  tornarPublico: boolean
  competenciaList: string[]
  habilidadeList: string[]
  experienciaList: ExperienciaList[] | undefined
  // key: number
  // id: number
}

interface createCvUseCaseResponse {
  funcao: string
  setorMercado: string
  tornarPublico: boolean
  competenciaList: string[]
  habilidadeList: string[]
  experienciaList: ExperienciaList[] | undefined
  key: number
  id: number
}

interface ExperienciaList {
  // key: Key
  // CVId: number
  // ItemIndex: number
  nomeEmpresa: string
  funcao: string
  periodoInicio: string
  periodoFinal: string
  atividades: string
  // id: Id
}

// interface Key {
//   CVId: number
//   ItemIndex: number
// }

// interface Id {
//   CVId: number
//   ItemIndex: number
// }

export function createCvUseCase(httpClient: HttpClient) {
  async function exec(data: createCvUseCaseParams) {
    console.log("A Data que nos esperamos é: ", data)
    const response = await httpClient.request<createCvUseCaseResponse>({
      data: data,
      url: "/CV/Insert",
      method: "put",
    })
    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }
  return { exec }
}
