import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { getOrdemHomeUseCase } from "@/service/secretaria/getOrdemHomeUseCase"
import { listAllSecretariasUseCase } from "@/service/secretaria/listAllSecretariasUseCase"
import { SecretariasRoutes } from "@/types/navigation"
import React, { createContext, useContext, useState, ReactNode, useEffect } from "react"
import { SecretariaHome } from "./types"
import { getSecretariaListAllUseCase, SecretariaComplete } from "@/service/secretaria/getSecretariaListAllUseCase"

// type Secretaria = {
//   nome: SecretariaName
//   pathPage?: keyof SecretariasRoutes

//   nomeDaSecretaria: string | null
//   iconeNomeDefault: string
//   iconeNome?: string | null
//   isActive: boolean
// }
// export type SecretariaName = (typeof nomesSecretarias)[number]

// export const nomesSecretarias = [
//   "Administração",
//   "Agricultura",
//   "COMDCA",
//   "Esportes",
//   "Finanças",
//   "Mulher",
//   "Assistência Social",
//   "Educação",
//   "Infraestrutura",
//   "Governo",
//   "Saúde",
// ] as const

type SecretariasContextType = {
	secretariasJaCarregadas: boolean
	secretarias: SecretariaComplete[]
	secretariasHome: SecretariaHome[]
	carregarSecretarias: () => Promise<void>
	// obterSecretariaPorNome: (nome: string) => SecretariaComplete
}

const SecretariasContext = createContext<SecretariasContextType | undefined>(undefined)

export const SecretariasProvider = ({ children }: { children: ReactNode }) => {
	const [secretariasJaCarregadas, setSecretariasJaCarregadas] = useState(false)
	const [secretariasLocal, setSecretariasLocal] = useState<SecretariaComplete[]>([])
	const [secretariasHome, setSecretariasHome] = useState<SecretariaHome[]>([])

	async function carregarSecretarias() {
		const secretariasListFetch = await getSecretariaListAllUseCase(AxiosAdapter()).exec()

		const secretariasAtivas = secretariasListFetch
			.filter((secretaria) => secretaria.isActive)
			.map((secretaria) => ({
				...secretaria,
				secretariaMenuList: secretaria.secretariaMenuList.filter((menu) => menu.isActive),
			}))

		// // Atualiza o estado com o novo array imutável
		setSecretariasLocal(secretariasAtivas)

		setSecretariasJaCarregadas(true)
	}

	async function getSecretariasHome() {
		try {
			const response = await getOrdemHomeUseCase(AxiosAdapter()).exec(5)

			const secretariasValidas = response.filter((s: any) => s && s.id && s.isActive).slice(0, 5)

			setSecretariasHome(secretariasValidas)
		} catch (error: any) {
			console.log("Ocorreu um erro: ", error)
		}
	}

	useEffect(() => {
		LoadSecretarias()
	}, [])

	async function LoadSecretarias() {
		await carregarSecretarias()
		await getSecretariasHome()
	}

	return (
		<SecretariasContext.Provider
			value={{
				secretariasHome,
				secretariasJaCarregadas,
				secretarias: secretariasLocal,
				// obterSecretariaPorNome,
				carregarSecretarias: LoadSecretarias,
			}}
		>
			{children}
		</SecretariasContext.Provider>
	)
}

export const useSecretarias = () => {
	const context = useContext(SecretariasContext)
	if (!context) {
		throw new Error("useSecretarias deve ser usado dentro de um SecretariasProvider")
	}
	return context
}
