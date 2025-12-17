import { HttpClient } from "@/types/interfaces/HttpClient"

export interface CategoriaInfo {
	infoList: InfoList[]
	nome: string
	cor: number
	descricao: string
	iconeNome: string
	corNome: string
	ativa: boolean
	key: number
	id: number
	isNew: boolean
}

export interface InfoList {
	categoriaId: number
	categoriaNome: string
	lead: string
	conteudo: string
	extensaoCapa: string
	fotoCapa: string
	ativa: boolean
	key: string
	id: string
	isNew: boolean
}

export function getCategoriasAtivasUseCase(httpClient: HttpClient) {
	async function exec() {
		const response = await httpClient.request<CategoriaInfo[]>({
			url: `/Categoria/GetAtivas`,
		})

		if (!response.sucesso) throw new Error(response.mensagem)

		return response.data
	}

	return { exec }
}
