export type User = {
  id?: number
  userName?: string
  nome?: string
  sobrenome?: string
  email?: string
  telefone?: string
  // celular?: string
  // aceitaMsgWhastApp: boolean
  rg?: string
  cpf?: string
  orgaoExpedidor?: string
  token?: string
  bairroId: number
  bairroNome: string
}

export interface AuthResponse {
  access_token: string
  token_type: string
  expires_in: number
  refresh_token: string
  id: number
  email: string
  telefone: string
  roles: string
  permissions: any
  nome: string
  sobrenome: string
  nomeCompleto: string
  cpf: string
  rg: string
  orgaoExpedidor: string
  bairroId: any
  bairroNome: any
  userName: string
  ".issued": string
  ".expires": string
}
