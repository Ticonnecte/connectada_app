// AppDataContext.tsx
import React, { createContext, useContext, useState, useEffect, ReactNode } from "react"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { getOrdemHomeUseCase as getComerciosHomeUseCase } from "@/service/comercio/comercioLoja/getOrdemHomeUseCase"
import { getOrdemHomeUseCase as getSecretariasHomeUseCase } from "@/service/secretaria/getOrdemHomeUseCase"
import { getSecretariaListAllUseCase } from "@/service/secretaria/getSecretariaListAllUseCase"

import { SecretariaComplete } from "@/service/secretaria/getSecretariaListAllUseCase"
import { ComercioHome, redeSociasPrefeitura, SecretariaHome } from "./types"
import { getRedeSociaisPrefeituraUseCase } from "@/service/getRedeSociaisPrefeituraUseCase"

type AppStartupDataContextType = {
	carregado: boolean
	carregarDadosIniciais: () => Promise<void>
	comerciosHome: ComercioHome[]
	secretariasHome: SecretariaHome[]
	secretarias: SecretariaComplete[]
	redeSociais: redeSociasPrefeitura
}

const AppStartupDataContext = createContext<AppStartupDataContextType | undefined>(undefined)

let comercios: ComercioHome[] = []
let secretariasList: SecretariaComplete[] = []
let secretariasHomeList: SecretariaHome[] = []
let redeSociaisResponse: redeSociasPrefeitura = {
	facebook: "",
	youtube: "",
	instagram: "",
	site: "",
}

export const AppStartupDataProvider = ({ children }: { children: ReactNode }) => {
	const [carregado, setCarregado] = useState(false)

	const [comerciosHome, setComerciosHome] = useState<ComercioHome[]>(comercios)
	const [secretariasHome, setSecretariasHome] = useState<SecretariaHome[]>(secretariasList)
	const [secretarias, setSecretarias] = useState<SecretariaComplete[]>(secretariasList)
	const [redeSociais, setRedeSociais] = useState<redeSociasPrefeitura>(redeSociaisResponse)

	const carregarDados = async () => {
		const axios = AxiosAdapter()

		const comerciosPromise = getComerciosHomeUseCase(axios)
			.exec(7)
			.then((res) => (comercios = res))
			.catch((err) => console.error("Erro ao carregar comerciosHome:", err))

		const secretariasListPromise = getSecretariaListAllUseCase(axios)
			.exec()
			.then((res) => (secretariasList = res))
			.catch((err) => console.error("Erro ao carregar secretarias:", err))

		const secretariasHomePromise = getSecretariasHomeUseCase(axios)
			.exec(5)
			.then((res) => (secretariasHomeList = res))
			.catch((err) => console.error("Erro ao carregar secretariasHome:", err))

		const redeSociaisPromise = getRedeSociaisPrefeituraUseCase(axios)
			.exec()
			.then((res) => (redeSociaisResponse = res))
			.catch((err) => console.error("Erro ao carregar redeSociais:", err))

		// Executa todas em paralelo
		await Promise.all([comerciosPromise, secretariasListPromise, secretariasHomePromise, redeSociaisPromise])

		// Atualiza os states somente com dados válidos
		if (comercios.length > 0) setComerciosHome(comercios)

		if (secretariasList.length > 0) {
			const secretariasAtivas = secretariasList
				.filter((s) => s.isActive)
				.map((s) => ({
					...s,
					secretariaMenuList: s.secretariaMenuList.filter((m) => m.isActive),
				}))
			setSecretarias(secretariasAtivas)
		}

		if (secretariasHomeList.length > 0) setSecretariasHome(secretariasHomeList)

		if (
			redeSociaisResponse.facebook ||
			redeSociaisResponse.instagram ||
			redeSociaisResponse.youtube ||
			redeSociaisResponse.site
		) {
			setRedeSociais(redeSociaisResponse)
		}

		setCarregado(true)
	}

	useEffect(() => {
		carregarDados().catch((e) => {
			console.trace("Debug: erro capturado")
			console.trace("Error ao carregar dados iniciais: ", e)
		})
	}, [])

	return (
		<AppStartupDataContext.Provider
			value={{
				carregado,
				carregarDadosIniciais: carregarDados,
				comerciosHome,
				secretariasHome,
				secretarias,
				redeSociais,
			}}
		>
			{children}
		</AppStartupDataContext.Provider>
	)
}

export const useAppStartupData = () => {
	const context = useContext(AppStartupDataContext)
	if (!context) throw new Error("useAppStartupData deve ser usado dentro de um AppStartupDataProvider")
	return context
}
