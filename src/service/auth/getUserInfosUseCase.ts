// import { User } from "@/types/interfaces/configs"
// import { HttpClient } from "@/types/interfaces/HttpClient"

// export interface getuserInfosUseCaseParams {
//   id: number
// }

// export function getUserInfosUseCase(httpClient: HttpClient) {
//   async function exec(params: getuserInfosUseCaseParams) {
//     const response = await httpClient.request<User>({
//       url: "/Cidadao/GetOne",
//       method: "get",
//       params,
//     })

//     if (!response.sucesso) throw new Error(response.mensagem)

//     return response.data
//   }

//   return { exec }
// }
