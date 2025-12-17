import { HttpClient } from "@/types/interfaces/HttpClient";

interface RequestBody {
    enqueteId: number;
    opcoes: number[];
}

export function responderEnqueteUseCase(httpClient: HttpClient) {
    async function exec(data: RequestBody) {
        const response = await httpClient.request<unknown>({
            method: "post",
            url: "/Enquete/Responder",
            data
        });

        if (!response.sucesso) throw new Error(response.mensagem)

        return response.data
    }

    return { exec }
}