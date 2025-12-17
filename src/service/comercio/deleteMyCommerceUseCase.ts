import { HttpClient } from "@/types/interfaces/HttpClient"

interface deleteMyCommercesUseCaseParams {
	id: string
}

export function deleteMyCommercesUseCase(httpClient: HttpClient) {
	async function exec(params: deleteMyCommercesUseCaseParams) {
		const response = await httpClient.request<unknown>({
			method: "delete",
			url: "/Comercio/Delete",
			params,
		})

		if (!response.sucesso) throw new Error(response.mensagem)

		return response.data
	}

	return { exec }
}
