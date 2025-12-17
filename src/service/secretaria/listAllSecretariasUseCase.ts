import { PIList } from "@/types/interfaces/base"
import { HttpClient } from "@/types/interfaces/HttpClient"

export type loadInitialSecretarias = secretaria[]

export interface secretaria {
  iconeNome?: string
  ordemHome?: number
  nome: string
  nomeSecretario: string
  isActive: boolean
  secretariaMenuList: SecretariaMenuList[]
  key: string
  id: string
  isNew: boolean
}

export interface SecretariaMenuList {
  key: Key
  secretariaId: string
  ordemIdx: number
  iconeNome: string
  titulo: string
  secretariaNome: string
  isActive: boolean
  rotaInternaId: number
  rotaInternaPath: string
  id: Id
  isNew: boolean
}

interface Key {
  SecretariaId: string
  OrdemIdx: number
}

interface Id {
  SecretariaId: string
  OrdemIdx: number
}

export function listAllSecretariasUseCase(httpClient: HttpClient) {
  async function exec() {
    const response = await httpClient.request<PIList[]>({
      url: "/Secretaria/GetSecretariaList",
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }

  return { exec }
}
