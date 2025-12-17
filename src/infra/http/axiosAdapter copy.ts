// import { config } from "@/config/environment"
// import useSessionStore from "@/store/session"

// import { IUseApiConfig, HttpClient, ResponseApi, HttpStatusCode } from "@/types/interfaces/HttpClient"
// import axios, { AxiosInstance } from "axios"
// import { sessionLocalStorage } from "../localStorage/sessionLocalStorage"
// import { refreshTokenUseCase } from "@/service/auth/refreshTokenUseCase"

// const API_URL_BASE = config.EXPO_PUBLIC_API_URL

// class AxiosAdapter implements HttpClient {
//   private apiClient: AxiosInstance

//   constructor() {
//     const {
//       user: { token },
//       logout,
//     } = useSessionStore.getState()

//     this.apiClient = axios.create({
//       baseURL: API_URL_BASE,
//       timeout: config.API_TIMEOUT,
//       withCredentials: true,
//       headers: {
//         Authorization: `Bearer ${token}`,
//         TenantId: config.TENANT_ID,
//       },
//     })

//     this.apiClient.interceptors.response.use(
//       (request) => {
//         return request
//       },
//       async (error) => {
//         if (axios.isAxiosError(error) && error.response?.status === HttpStatusCode.unauthorized) {
//           try {
//             const refreshTokenLocalStore = await sessionLocalStorage.getRefreshToken()
//             const { device } = await sessionLocalStorage.getSession()

//             if (!refreshTokenLocalStore) throw new Error("refreshToken não existe")

//             // Executa o refreshTokenUseCase e aguarda a renovação do token
//             const responseRefreshToken = await refreshTokenUseCase(this).exec({
//               device_id: device.device_id,
//               refresh_token: refreshTokenLocalStore,
//             })
//             if (error.config?.headers) {
//               error.config.headers["Authorization"] = `Bearer ${responseRefreshToken.access_token}`
//             }
//             return this.apiClient.request(error?.config!)
//           } catch (refreshError) {
//             logout()
//             sessionLocalStorage.clearSession()
//             console.error("Erro de autenticação (401):", error.message)
//             console.error("Erro ao tentar renovar o token:", refreshError)
//           }
//         }
//         return Promise.reject(error)
//       }
//     )
//   }

//   async request<ResponseSuccess>(config: IUseApiConfig): Promise<ResponseApi<ResponseSuccess>> {
//     let messageDefault: string | null = null
//     try {
//       // console.log(`Requisição para => ${API_URL_BASE}${config.url}`)
//       // console.log("params =>", config.params)
//       // console.log("data =>", config.data)
//       const response = await this.apiClient(config)

//       // console.log("response =>", response.data)

//       return { sucesso: true, status: response.status, data: response.data }
//     } catch (error: any) {
//       if (axios.isAxiosError(error)) {
//         console.error("Erro:", error.message)

//         if (error.response) {
//           if (error.response.status == HttpStatusCode.serverError)
//             messageDefault = "Erro desconhecido. Por favor, tente novamente mais tarde."
//           console.error("Status:", error.response.status)
//           console.error("Dados:", error.response.data)
//         } else if (error.request) {
//           console.error("Nenhuma resposta recebida, verifique sua conexão ou o servidor.")
//         }
//       } else {
//         console.error("Erro inesperado:", error)
//       }

//       return {
//         sucesso: false,
//         status: error.status,
//         mensagem: messageDefault ?? error.response.data.Message,
//       } as ResponseApi<ResponseSuccess>
//     }
//   }
// }

// export { AxiosAdapter }
