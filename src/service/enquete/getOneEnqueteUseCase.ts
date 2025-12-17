import { HttpClient } from "@/types/interfaces/HttpClient";


export interface Enquete {
    nome: string
    vigenciaInicio: string
    vigenciaFinal: string
    isMultiVal: boolean
    metaRespostas: number
    pergunta: string
    enqueteOpcaoList: EnqueteOpcaoList[]
    enqueteResposta: EnqueteResposta
    key: number
    id: number
    isNew: boolean
}

export interface EnqueteOpcaoList {
    key: Key
    enqueteId: number
    opcaoIdx: number
    texto: string
    id: Id
    isNew: boolean
}

export interface Key {
    EnqueteId: number
    OpcaoIdx: number
}

export interface Id {
    EnqueteId: number
    OpcaoIdx: number
}

export interface EnqueteResposta {
    enqueteId: number
    opcoes: number[]
}


export function getOneEnqueteUseCase(httpClient: HttpClient) {
    async function exec(data: { id: number }) {
        //TODO FAZER O FILTRO FUNCIONAR
        const response = await httpClient.request<Enquete>({
            url: "/Enquete/GetOne",
            params: data,
        })

        if (!response.sucesso) throw new Error(response.mensagem)

        return response.data
    }

    return { exec }
}