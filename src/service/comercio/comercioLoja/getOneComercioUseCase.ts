import { PIPagination } from "@/types/interfaces/base"
import { HttpClient } from "@/types/interfaces/HttpClient"

export interface Comercio {
	nome: string
	descricao: string
	numeroWhatsApp: string
	ordemHome: number
	extensaoCapa: any
	fotoCapa: string
	abreAs: string
	fechaAs: string
	isActive: boolean
	enderecoId: number
	enderecoCompleto: string
	tipoComercioId: number
	tipoComercioNome: string
	categorias: { id: number; nome: string }[]
	key: string
	id: string
	isNew: boolean
	placeId?: string
}

interface getOneComercioUseCaseParams {
	id: string
}

export function getOneComercioUseCase(httpClient: HttpClient) {
	async function exec(params: getOneComercioUseCaseParams) {
		const response = await httpClient.request<Comercio>({
			url: "/Comercio/GetOne",
			params,
		})

		if (!response.sucesso) throw new Error(response.mensagem)

		return response.data
	}

	return { exec }
}
