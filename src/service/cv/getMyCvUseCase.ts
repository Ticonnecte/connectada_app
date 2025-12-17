import { HttpClient } from "@/types/interfaces/HttpClient"

export interface getMyCv {
  funcao: string
  setorMercado: string
  tornarPublico: boolean
  competenciaList: string[]
  habilidadeList: string[]
  experienciaList: ExperienciaList[]
  key: number
  id: number
  isNew: boolean
}

export interface ExperienciaList {
  key: Key
  CVId: number
  ItemIndex: number
  nomeEmpresa: string
  funcao: any
  periodoInicio: string
  periodoFinal: string
  atividades: string
  id: Id
  isNew: boolean
}

export interface Key {
  CVId: number
  ItemIndex: number
}

export interface Id {
  CVId: number
  ItemIndex: number
}

export function getMyCvUseCase(httpClient: HttpClient) {
  async function exec() {
    const response = await httpClient.request<getMyCv>({
      url: `/CV/MeuCurriculo`,
    })
    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }
  return { exec }
}
