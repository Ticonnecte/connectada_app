export type RotasInternasList = RotaInterna[]

export interface RotaInterna {
  nome: string
  path: string
  key: number
  id: number
  isNew: boolean
}

export function getRotasInternasUseCase() {
  async function exec() {}
  return { exec }
}
