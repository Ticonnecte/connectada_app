import { HttpClient } from "@/types/interfaces/HttpClient"

export interface RequestBody {
	nome: string
	descricao: string
	extensaoCapa: string
	fotoCapa: string
	comercioId: string
	valor: number
}

export function registerProductUseCase(httpClient: HttpClient) {
	async function exec({ data }: { data: RequestBody }) {
		const response = await httpClient.request<unknown>({
			url: "/Produto/Post",
			method: "post",
			data,
		})

		if (!response.sucesso) throw new Error(response.mensagem)

		return response.data
	}

	return { exec }
}
