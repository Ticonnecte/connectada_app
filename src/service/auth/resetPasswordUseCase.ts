import { AuthResponse } from "@/types/interfaces/configs"
import { HttpClient } from "@/types/interfaces/HttpClient"
import { registerParams } from "./loginUseCase"

export interface passwordParams {
  newPassword: string
  userName: string
  deviceId: string
  deviceName: string
  deviceType: string
  code: string
}

export function resetPasswordUseCase(httpClient: HttpClient) {
  async function exec(data: passwordParams) {
    const response = await httpClient.request(
      /*<AuthResponse>*/ {
        url: "/Account/ResetPassword",
        method: "post",
        data: data,
      }
    )

    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }
  return { exec }
}
