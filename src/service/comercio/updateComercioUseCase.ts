import { HttpClient } from "@/types/interfaces/HttpClient"

export interface Categoria {
  key: number
}

export interface RequestBody {
  key: string // comercioId para update
  nome: string
  descricao: string
  abreAs: string
  fechaAs: string
  numeroWhatsApp: string
  isActive: boolean
  enderecoId: number
  tipoComercioId: number
  categorias: Categoria[]
  extensaoCapa: string
  fotoCapa: string
}

export function updateComercioUseCase(httpClient: HttpClient) {
  async function exec({ data }: { data: RequestBody }) {
    const response = await httpClient.request<unknown>({
      url: "/Comercio/Put",
      method: "put",
      data,
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }

  return { exec }
}