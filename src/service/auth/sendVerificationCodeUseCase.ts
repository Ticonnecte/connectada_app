import { servicoEnvioMsgEnum } from "@/config/constants"
import { HttpClient } from "@/types/interfaces/HttpClient"

export interface verifyAccountUseCaseParams {
  userName: string
  servicoEnvioMsg: servicoEnvioMsgEnum
}

export function sendVerificationCodeUseCase(httpClient: HttpClient) {
  async function exec(data: verifyAccountUseCaseParams) {
    const response = await httpClient.request({
      url: "/Account/SendVerificationCode",
      method: "post",
      data,
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }

  return { exec }
}
