import { HttpClient } from "@/types/interfaces/HttpClient";

export interface listPesquisasVigentesResponse {
    data: Pesquisa[]
    page: number
    totalRows: number
    pageSize: number
    tipoPaginacao: number
}

interface Pesquisa {
    nome: string
    vigenciaInicio: string
    vigenciaFinal: string
    googleFormsUrl: string
    key: number
    id: number
    isNew: boolean
}

export function listPesquisasVigentesUseCase(httpClient: HttpClient) {
    async function exec(data: { pageSize: number; page: number }) {
        //TODO FAZER O FILTRO FUNCIONAR
        const response = await httpClient.request<listPesquisasVigentesResponse>({
            url: "/Pesquisa/GetVigentes",
            params: data,
        })

        if (!response.sucesso) throw new Error(response.mensagem)

        return response.data
    }

    return { exec }
}