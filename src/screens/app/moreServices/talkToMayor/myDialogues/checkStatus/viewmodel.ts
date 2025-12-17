// import { useNavigation } from "@react-navigation/native"

// export function useCheckStatusViewModel() {
//   const { navigate } = useNavigation()

//   function handleSendToMyDialogues() {
//     // navigate("MyDialogues")
//   }

//   function handleSendToCreateDialogue() {
//     // navigate("CreateDialogue")
//   }

//   const CheckStatusList = [
//     {
//       id: 1,
//       title: `Análise`,
//       date: `15/06/2025`,
//       desc: `Estamos analisando a sua reclamação.`,
//     },
//     {
//       id: 2,
//       title: `Aguardadando Agendamento`,
//       date: `15/06/2025`,
//       desc: `Aguardando o agendamento do dia para resolver a problemática.`,
//     },
//     {
//       id: 3,
//       title: `Em Execução`,
//       date: `15/06/2025`,
//       desc: `Já estamos executando as devidas providências para a problemática.`,
//     },
//     {
//       id: 4,
//       title: `Finalizado`,
//       date: `15/06/2025`,
//       desc: `As providências ja foram tomadas.`,
//     },
//   ]

//   const status = "Finalizado"

//   return { handleSendToCreateDialogue, handleSendToMyDialogues, status, CheckStatusList }
// }

import { useQuery } from "@tanstack/react-query";
import { HttpClient } from "@/types/interfaces/HttpClient";
import { useHistoryDiologueService, getAllHistoryResponse } from "@/service/historyDialogue";
import { queryKeys } from "@/lib/react-query"; // Se você tiver isso estruturado para cache key padrão

interface useHistoryViewModelProps {
    httpClient: HttpClient;
    dialogoId: string;
}

export default function useHistoryViewModel({ httpClient, dialogoId }: useHistoryViewModelProps) {
    const { getAllHistory } = useHistoryDiologueService(httpClient);

    const {
        data: historyData,
        isFetching,
        error,
    } = useQuery<getAllHistoryResponse>({
        queryKey: [queryKeys.listHistoryDialogue, dialogoId],
        queryFn: async () => {
            try {
                const response = await getAllHistory(dialogoId);
                return response;
            } catch (err) {
                console.error("Erro ao buscar histórico:", err);
                throw err;
            }
        },
        enabled: !!dialogoId, // só busca se tiver ID
    });

    return {
        historyData,
        historicoList: historyData?.historicoList ?? [],
        isFetching,
        error,
    };
}

