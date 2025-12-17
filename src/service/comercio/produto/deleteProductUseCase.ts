import { HttpClient } from "@/types/interfaces/HttpClient"

interface deleteProductUseCaseParams {
	id: string
}

export function deleteProductUseCase(httpClient: HttpClient) {
	async function exec(params: deleteProductUseCaseParams) {
		const response = await httpClient.request<unknown>({
			method: "delete",
			url: "/Produto/Delete",
			params,
		})

		if (!response.sucesso) throw new Error(response.mensagem)

		return response.data
	}

	return { exec }
}
