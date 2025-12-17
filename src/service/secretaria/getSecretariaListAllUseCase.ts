import { HttpClient } from "@/types/interfaces/HttpClient"

export interface SecretariaComplete {
	iconeNome?: string
	ordemHome: number
	nome: string
	nomeSecretario: string
	isActive: boolean
	secretariaMenuList: SecretariaMenuList[]
	key: string
	id: string
	isNew: boolean
}

export interface SecretariaMenuList {
	key: Key
	secretariaId: string
	ordemIdx: number
	iconeNome: string
	titulo: string
	secretariaNome: string
	isActive: boolean
	rotaTipoEnum: number
	rotaTipoEnumNome: string
	rotaInternaId: number
	path: string
	id: Id
	isNew: boolean
}

export interface Key {
	SecretariaId: string
	OrdemIdx: number
}

export interface Id {
	SecretariaId: string
	OrdemIdx: number
}

export function getSecretariaListAllUseCase(httpclient: HttpClient) {
	async function exec() {
		const response = await httpclient.request<SecretariaComplete[]>({
			url: `/Secretaria/GetAll`,
		})

		if (!response.sucesso) throw new Error(response.mensagem)
		return response.data
	}
	return { exec }
}
