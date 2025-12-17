import { HttpClient } from "@/types/interfaces/HttpClient"

export interface getCv {
  cidadaoId: number
  cidadaoNome: string
  funcao: string
  setorMercado: string
  tornarPublico: boolean
  competenciaList: string[]
  habilidadeList: string[]
  experienciaList: ExperienciaList[]
  key: number
  id: number
}

export interface ExperienciaList {
  key: Key
  CVId: number
  ItemIndex: number
  nomeEmpresa: string
  funcao: string
  periodoInicio: string
  periodoFinal: string
  atividades: string
  id: Id
}

export interface Key {
  CVId: number
  ItemIndex: number
}

export interface Id {
  CVId: number
  ItemIndex: number
}

export function getOneCvUseCase(httpClient: HttpClient) {
  async function exec(id: number) {
    const response = await httpClient.request<getCv>({
      url: `/CV/GetOne?id=${id}`,
    })
    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }
  return { exec }
}
