import { useEffect } from "react"
import useSessionStore from "./store/session"
import { sessionLocalStorage } from "./infra/localStorage/sessionLocalStorage"
import { refreshTokenUseCase } from "./service/auth/refreshTokenUseCase"
import { AxiosAdapter } from "./infra/http/axiosAdapter"
import { useNotification } from "./contexts/notification"
import { useAppStartupData } from "./contexts/appStartupData/appStartupDataContext"

export function AppInitializer({ onReady }: { onReady: () => void }) {
	const httpClient = AxiosAdapter()
	const { exec: refreshTokenUseCaseExec } = refreshTokenUseCase(httpClient)
	const { setSession, logout } = useSessionStore()
	// const { carregarDadosIniciais } = useAppStartupData()

	const { registerPushTokens } = useNotification()

	// Etapa 1 - Verifica e renova sessão
	const autenticarSessao = async () => {
		const userLocalStorage = await sessionLocalStorage.getSession()
		if (!userLocalStorage.token) throw new Error("Token não encontrado")
		setSession({ ...userLocalStorage })

		const refreshToken = userLocalStorage.refreshToken
		if (!refreshToken) throw new Error("Refresh token não encontrado")

		const resRefreshToken = await refreshTokenUseCaseExec({
			device_id: userLocalStorage.device.device_id,
			refresh_token: refreshToken,
		})
			.then((data) => ({ ...data, sucesso: true }))
			.catch(() => ({ sucesso: false }))

		if (!resRefreshToken.sucesso) throw new Error("Refresh token inválido")
	}

	const init = async () => {
		try {
			// await carregarDadosIniciais().catch((e) => {
			// 	console.log("Error ao carregar dados iniciais: ", e)
			// })

			await autenticarSessao().catch(async (e) => {
				await sessionLocalStorage.clearSession()
				logout()
				console.log("Error ao autenticar: ", e)
			})
			// await registerPushTokens() // ativar se necessário
		} catch (error) {
			console.warn("Erro na inicialização:", error)

			// logout()
		} finally {
			onReady()
		}
	}

	useEffect(() => {
		init()
	}, [])

	return null
}
