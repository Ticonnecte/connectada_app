import { HttpClient } from "@/types/interfaces/HttpClient"

export interface getAllVagasRequest {
  data: vagas[]
  page: number
  totalRows: number
  pageSize: number
  tipoPaginacao: number
}

export interface vagas {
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

export function useVagasService(httpClient: HttpClient) {
  async function getAllVacancies() {
    const response = await httpClient.request<getAllVagasRequest>({
      url: "/OfertaVaga/GetFiltered",
      params: { pageSize: 1500, page: 1 },
      // TODO PASSAR OS PARAMS DINAMICO E MUDAR PARA GETALL
      // PRAXEDES: O ENDPOINT GETALL NÃO EXISTE
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    console.log(response.data)

    return response.data
  }

  return { getAllVacancies }
}
