import { config } from "@/config/environment"
import useSessionStore from "@/store/session"

import { IUseApiConfig, HttpClient, ResponseApi, HttpStatusCode } from "@/types/interfaces/HttpClient"
import axios, { AxiosInstance } from "axios"
import { sessionLocalStorage } from "../localStorage/sessionLocalStorage"
import { refreshTokenUseCase } from "@/service/auth/refreshTokenUseCase"

const API_URL_BASE = config.EXPO_PUBLIC_API_URL

export function AxiosAdapter(): HttpClient {
	const {
		user: { token },
		logout,
	} = useSessionStore.getState()

	const apiClient: AxiosInstance = axios.create({
		baseURL: API_URL_BASE,
		timeout: config.API_TIMEOUT,
		withCredentials: true,
		headers: {
			Authorization: `Bearer ${token}`,
			TenantId: config.TENANT_ID,
		},
	})

	apiClient.interceptors.response.use(
		(response) => response,
		async (error) => {
			if (axios.isAxiosError(error) && error.response?.status === HttpStatusCode.unauthorized) {
				try {
					const refreshTokenLocalStore = await sessionLocalStorage.getRefreshToken()
					const { device } = await sessionLocalStorage.getSession()

					if (!refreshTokenLocalStore) throw new Error("refreshToken não existe")

					const responseRefreshToken = await refreshTokenUseCase({ request: apiClient }).exec({
						device_id: device.device_id,
						refresh_token: refreshTokenLocalStore,
					})

					if (error.config?.headers) {
						error.config.headers["Authorization"] = `Bearer ${responseRefreshToken.access_token}`
					}

					return apiClient.request(error?.config!)
				} catch (refreshError) {
					logout()
					sessionLocalStorage.clearSession()
					console.error("Erro de autenticação (401):", error.message)
					console.error("Erro ao tentar renovar o token:", refreshError)
				}
			}

			return Promise.reject(error)
		}
	)

	async function request<ResponseSuccess>(config: IUseApiConfig): Promise<ResponseApi<ResponseSuccess>> {
		let messageDefault: string | null = null

		try {
			const response = await apiClient(config)

			return {
				sucesso: true,
				status: response.status,
				data: response.data,
			}
		} catch (error: any) {
			if (axios.isAxiosError(error)) {
				console.error("Erro:", error.message)

				if (error.response) {
					if (error.response.status === HttpStatusCode.serverError) {
						messageDefault = "Erro desconhecido. Por favor, tente novamente mais tarde."
					}

					console.error("Status:", error.response.status)
					console.error("Dados:", error.response.data)
				} else if (error.request) {
					console.error("Nenhuma resposta recebida, verifique sua conexão ou o servidor.")
				}
			} else {
				console.error("Erro inesperado:", error)
			}

			return {
				sucesso: false,
				status: error.status,
				errorCode: error.response.data.error,
				mensagem: messageDefault ?? error.response?.data?.Message,
			} as ResponseApi<ResponseSuccess>
		}
	}

	return {
		request,
	}
}
