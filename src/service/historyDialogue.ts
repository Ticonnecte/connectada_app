import { HttpClient } from "@/types/interfaces/HttpClient";

export interface getAllHistoryResponse {
    assuntoDialogoEnum: number
    assuntoDialogoEnumNome: string
    dialogoStatusEnum: number
    dialogoStatusEnumNome: string
    historicoList: HistoricoList[]
    key: string
    id: string
    isNew: boolean
}

export interface HistoricoList {
    dialogoId: string
    sequenciaIndex: number
    descricao: string
    dhTransicao: string
    statusEnum: number
    statusEnumNome: string
}

export function useHistoryDiologueService(httpClient: HttpClient){
    async function getAllHistory(dialogoId: string) {
        console.log("🔁 Buscando histórico para ID:", dialogoId); // esse deve aparecer!
    
        const response = await httpClient.request<getAllHistoryResponse>({
            url: `/Dialogo/GetHistorico?id=${dialogoId}`
        });
    
        console.log("📦 Resposta bruta do backend:", response); // importante!
    
        if (!response.sucesso) throw new Error(response.mensagem);
    
        console.log("✅ Dados recebidos:", response.data);
        return response.data;
    }
    

    return { getAllHistory }
}