import { HttpClient } from "@/types/interfaces/HttpClient"

export interface selectPlaceByGPlaceIdUseCaseParams {
	placeId: string
	sessionToken: string
}

export interface selectPlaceByGPlaceIdUseCaseResponse {
	rua: string
	numero: any
	complemento: string
	bairro: any
	cep: string
	enderecoCompleto: string
	coordenadas: {
		lat: number
		lng: number
	}
	googleMapsPlaceId: string
	cidadeId: number
	cidadeNome: string
	estadoSigla: string
	key: number
	id: number
	isNew: boolean
}

export function selectPlaceByGPlaceIdUseCase(httpClient: HttpClient) {
	async function exec(data: selectPlaceByGPlaceIdUseCaseParams) {
		const response = await httpClient.request<selectPlaceByGPlaceIdUseCaseResponse>({
			method: "post",
			url: "/Endereco/SelectPlaceByGPlaceId",
			data: data,
		})

		if (!response.sucesso) throw new Error(response.mensagem)

		return response.data
	}

	return { exec }
}
