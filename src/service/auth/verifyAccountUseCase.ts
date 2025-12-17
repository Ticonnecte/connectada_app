import { AuthResponse } from "@/types/interfaces/configs"
import { HttpClient } from "@/types/interfaces/HttpClient"

export interface verifyAccountUseCaseParams {
  userName: string
  deviceId: string
  deviceName: string
  deviceType: string
  code: string
}

export function verifyAccountUseCase(httpClient: HttpClient) {
  async function exec(data: verifyAccountUseCaseParams) {
    const response = await httpClient.request<AuthResponse>({
      url: "/Account/VerifyAccount",
      method: "post",
      data,
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }

  return { exec }
}
