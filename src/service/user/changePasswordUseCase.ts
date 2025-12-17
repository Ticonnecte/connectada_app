import { HttpClient } from "@/types/interfaces/HttpClient"

interface RequestBody {
  OldPassword: string
  NewPassword: string
}

export function changePasswordUseCase(httpClient: HttpClient) {
  async function exec(data: RequestBody) {
    const response = await httpClient.request({
      url: "/Account/ChangePassword",
      method: "post",
      data,
    })

    if (!response.sucesso) throw new Error(response.mensagem)

    return response.data
  }

  return { exec }
}
