// import { config } from "@/config/environment"
// import useSessionUserStore from "@/infra/store/sessionUser"
// import { ResponseApi } from "@/types/api"
// import axios, { AxiosResponse } from "axios"

// interface IUseApiConfig extends AxiosRequestConfig {
//   method?: "get" | "post" | "put" | "patch" | "delete"
//   version?: "v1"
//   baseURL?: string
// }

// import type { AxiosRequestConfig } from "axios"

// const API_URL_BASE = config.EXPO_PUBLIC_API_URL

// async function useApi<ResponseSuccess = {}, ResponseError = {}>(data: IUseApiConfig) {
//   const { token } = useSessionUserStore.getState()
//   console.log(`token no useApi: ${token?.slice(0, 10)}`)
//   console.log("url no useapi: " + process.env.EXPO_PUBLIC_API_URL)

//   const instance = axios.create({
//     withCredentials: false,
//     baseURL: API_URL_BASE,
//     timeout: 15000,
//     headers: {
//       Authorization: `Bearer ${token}`,
//     },
//     ...data,
//   })

//   return (await instance(data)
//     .then((response) => {
//       if (Array.isArray(response.data)) return { sucesso: true, data: response?.data }

//       return { sucesso: true, ...(response?.data ?? {}) }
//     })
//     .catch((error) => {
//       const errorData = error?.response?.data ?? {}

//       if (axios.isAxiosError(error)) {
//         console.error("Erro:", error.message)
//         console.error("Route:", data?.url)
//         // Detalhes adicionais se disponíveis
//         if (error.response) {
//           console.error("Status:", error.response.status)
//           console.error("Dados:", errorData)
//         } else if (error.request) {
//           console.error("Nenhuma resposta recebida, verifique sua conexão ou o servidor.")
//         }
//       } else {
//         // Outros tipos de erro que não são do Axios
//         console.error("Erro inesperado:", error)
//       }

//       return { sucesso: false, ...errorData }
//     })) as ResponseApi<ResponseSuccess, ResponseError>
// }

// export { useApi }
