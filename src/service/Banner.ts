import { HttpClient } from "@/types/interfaces/HttpClient"

export interface getAllBannerRequest {
	data: Banners[]
	page: number
	totalRows: number
	pageSize: number
	tipoPaginacao: number
}

export interface Banners {
	nome: string
	descricao: string
	estaNaHome: boolean
	path: string
	tipoEnum: number
	tipoEnumNome: string
	imagemUrl: string
	dhUltimoUpdate: string
	ultimoEditor: string
	key: string
	id: string
	isNew: boolean
}

export function useBannersService(httpClient: HttpClient) {
	async function getAllBanners() {
		const response = await httpClient.request<getAllBannerRequest>({
			url: "/Banner/GetFiltered",
			params: { pageSize: 1500, page: 1 },
			// TODO PASSAR OS PARAMS DINAMICO E MUDAR PARA GETALL
			// PRAXEDES: O ENDPOINT GETALL NÃO EXISTE
		})

		if (!response.sucesso) throw new Error(response.mensagem)

		return response.data
	}

	return { getAllBanners }
}
