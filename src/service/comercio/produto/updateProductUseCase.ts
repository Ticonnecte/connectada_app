import { HttpClient } from "@/types/interfaces/HttpClient"

interface RequestBody {
	nome: string
	descricao: string
	extensaoCapa?: string
	fotoCapa?: string
	comercioId: string
	id: string
	key: string
	valor: string | number
}

export function updateProductUseCase(httpClient: HttpClient) {
	async function exec({ data }: { data: RequestBody }) {
		const response = await httpClient.request<unknown>({
			url: "/Produto/Put",
			method: "put",
			data,
		})

		if (!response.sucesso) throw new Error(response.mensagem)

		return response.data
	}

	return { exec }
}
