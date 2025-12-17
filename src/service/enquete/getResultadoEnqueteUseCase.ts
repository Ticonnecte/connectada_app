import { HttpClient } from "@/types/interfaces/HttpClient"

export interface ResultadoEnqueteResponse {
    key: number
    nome: string
    totalVotos: number
    resultado: Resultado[]
}

export interface Resultado {
    opcaoIdx: number
    texto: string
    qtdeVotos: number
}

export function getResultadoEnqueteUseCase(httpClient: HttpClient) {
    async function exec(data: { id: number }) {
        //TODO FAZER O FILTRO FUNCIONAR
        const response = await httpClient.request<ResultadoEnqueteResponse>({
            url: "/Enquete/GetResultado",
            params: data,
        })

        if (!response.sucesso) throw new Error(response.mensagem)

        return response.data
    }

    return { exec }
}