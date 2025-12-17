import { SecretariaHome } from "@/contexts/secretarias/types"
import { HttpClient } from "@/types/interfaces/HttpClient"

export function getOrdemHomeUseCase(httpClient: HttpClient) {
	async function exec(qntd: number) {
		const response = await httpClient.request<SecretariaHome[]>({
			url: `/Secretaria/GetHome?qtde=${qntd}`,
		})
		if (!response.sucesso) throw new Error(response.mensagem)

		return response.data
	}
	return { exec }
}
