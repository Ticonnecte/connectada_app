import { PIPagination } from "@/types/interfaces/base"
import { HttpClient } from "@/types/interfaces/HttpClient"
import { Comercio } from "../comercio/getMyCommercesUseCase"
import { InfoList } from "./getCategoriasAtivasUseCase"

interface getOneInfoUseCaseParams {
	id: string
}

export function getOneInformacaoUseCase(httpClient: HttpClient) {
	async function exec(params: getOneInfoUseCaseParams) {
		const response = await httpClient.request<InfoList>({
			url: "/Info/GetOne",
			params,
		})

		if (!response.sucesso) throw new Error(response.mensagem)

		return response.data
	}

	return { exec }
}
