import { HttpClient } from "@/types/interfaces/HttpClient"

export function getOneNewsUseCase(httpClient: HttpClient) {
	async function exec({ newsId }: { newsId: number }) {
		const response = await httpClient.request({
			url: `/Noticia/GetOne?id=${newsId}`,
		})

		if (!response.sucesso) throw new Error(response.mensagem)

		return response.data
	}

	return { exec }
}
