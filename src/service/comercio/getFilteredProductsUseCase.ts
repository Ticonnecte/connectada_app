import { PIPagination } from "@/types/interfaces/base"
import { HttpClient } from "@/types/interfaces/HttpClient"

export interface Produto {
	id: string
	nome: string
	descricao: string
	valor: number
	fotoCapa: string
	extensaoCapa: string
	comercioId: string
}

interface getFilteredProductsUseCaseResponse {
	data: Produto[]
	page: number
	totalRows: number
	pageSize: number
	tipoPaginacao: number
}

export function getFilteredProductsUseCase(httpClient: HttpClient) {
	async function exec(params: { pageSize: number; page: number; comercioId: string }) {
		const response = await httpClient.request<getFilteredProductsUseCaseResponse>({
			url: "/Produto/GetFiltered",
			params,
		})

		if (!response.sucesso) throw new Error(response.mensagem)

		return response.data
	}

	return { exec }
}
