import { HttpClient } from "@/types/interfaces/HttpClient"

export interface getAllLocationHospitalResponse {
  data: unidadesDeSaude[]
  page: number
  totalRows: number
  pageSize: number
  tipoPaginacao: number
}

export type unidadesdeSaudeList = unidadesDeSaude[]

export interface unidadesDeSaude {
  tipoUnidadeEnumNome: string
  porteEnumNome: string
  regiaoAbrangenciaEnumNome: string
  situacaoEnumNome: string
  imagemUrl: string
  nome: string
  codigoCNES: string
  enderecoCompleto: string
  tipoUnidadeEnum: number
  porteEnum: number
  coordenadas: Coordenadas
  regiaoAbrangenciaEnum: number
  acessibilidade: boolean
  horarioFuncionamentoInicio: string
  horarioFuncionamentoFinal: string
  capacidadeAtendimentoDia: number
  situacaoEnum: number
  especialidadeMedicaList: EspecialidadeMedicaList[]
  servicoSaudeList: ServicoSaudeList[]
  key: string
  id: string
  isNew: boolean
}

export interface Coordenadas {
  lat: number
  lng: number
}

export interface EspecialidadeMedicaList {
  nome: string
  descricao: string
  key: number
  id: number
  isNew: boolean
}

export interface ServicoSaudeList {
  nome: string
  descricao: string
  key: number
  id: number
  isNew: boolean
}

export function useHealthService(httpClient: HttpClient) {
  async function getAllLocationHospital() {
    const response = await httpClient.request<unidadesdeSaudeList>({
      url: "/UnidadeBasicaSaude/GetAll",
      // //MUDADO PARA GETALL MAS NÃO TEM HÁ DADOS DE HOSPITAIS NO GETALL
      // params: { pageSize: 1500, page: 1 },
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }

  return { getAllLocationHospital }
}
