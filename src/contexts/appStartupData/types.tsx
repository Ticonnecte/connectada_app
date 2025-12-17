export interface ComercioHome {
  nome: string
  ordemHome: number
  iconeNome: string
  isActive: boolean
  categorias: any[]
  key: number
  id: number
  isNew: boolean
}

export interface SecretariasServer {
  iconeNome?: string
  ordemHome: number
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

export interface SecretariaHome {
  iconeNome?: string
  ordemHome: number
  nome: string
  nomeSecretario: string
  isActive: boolean
  secretariaMenuList: any[]
  key: string
  id: string
  isNew: boolean
}

export interface redeSociasPrefeitura {
  facebook: string
  youtube: string
  instagram: string
  site: string
}
