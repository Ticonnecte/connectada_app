import { HttpClient } from "@/types/interfaces/HttpClient"

export interface Secretaria {
  logoUrl: string
  extensaoImg: string
  ordemHome: number
  base64Img: string
  nome: string
  nomeSecretario: string
  secretariaMenuList: SecretariaMenuListGetOne[]
  key: string
  id: string
  isNew: boolean
}

export interface SecretariaMenuListGetOne {
  key: Key
  secretariaId: string
  ordemIdx: number
  iconeNome: string
  titulo: string
  secretariaNome: string
  isActive: boolean
  rotaTipoEnum: number
  rotaTipoEnumNome: string
  rotaInternaId: number
  path: string
  id: Id
  isNew: boolean
}

export interface Key {
  SecretariaId: string
  OrdemIdx: number
}

export interface Id {
  SecretariaId: string
  OrdemIdx: number
}

export function getOneSecretariaUseCase(httpclient: HttpClient) {
  async function exec(id: string) {
    const response = await httpclient.request<Secretaria>({
      url: `/Secretaria/GetOne?id=${id}`,
    })
    if (!response.sucesso) throw new Error(response.mensagem)
    return response.data
  }
  return { exec }
}
