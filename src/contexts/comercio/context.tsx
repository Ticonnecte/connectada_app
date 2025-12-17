import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { ComercioHome } from "./types"
import React, { createContext, useContext, useState, ReactNode, useEffect } from "react"
import { getOrdemHomeUseCase } from "@/service/comercio/comercioLoja/getOrdemHomeUseCase"

type ComerciosContextType = {
	comerciosJaCarregados: boolean
	comerciosHome: ComercioHome[]
	carregarComercios: () => Promise<void>
}

const ComerciosContext = createContext<ComerciosContextType | undefined>(undefined)

export const ComerciosProvider = ({ children }: { children: ReactNode }) => {
	const [comerciosJaCarregados, setComerciosJaCarregados] = useState(false)
	const [comerciosHome, setComerciosHome] = useState<ComercioHome[]>([])

	async function getComerciosHome() {
		const response = await getOrdemHomeUseCase(AxiosAdapter()).exec(7)

		setComerciosHome(response)
	}

	async function loadComercios() {
		await getComerciosHome()
		setComerciosJaCarregados(true)
	}

	useEffect(() => {
		loadComercios()
	}, [])

	return (
		<ComerciosContext.Provider
			value={{
				comerciosHome,
				comerciosJaCarregados,
				carregarComercios: loadComercios,
			}}
		>
			{children}
		</ComerciosContext.Provider>
	)
}

export const useComercios = () => {
	const context = useContext(ComerciosContext)
	if (!context) {
		throw new Error("useComercios deve ser usado dentro de um ComerciosProvider")
	}
	return context
}
