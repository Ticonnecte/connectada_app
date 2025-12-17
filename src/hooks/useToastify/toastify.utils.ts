import { IToastifyProps } from "./toastify.constants"

export const generateId = (): string => {
  return `toast-${Date.now()}`
}

export const formatToastPayload = (payload: Omit<IToastifyProps, "type"> | string): Omit<IToastifyProps, "type"> => {
  // Se o payload for uma string, cria um objeto com a propriedade "message"
  if (typeof payload === "string") {
    return { message: payload }
  }
  return payload
}
