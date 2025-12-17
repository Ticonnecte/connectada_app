import { getResultadoEnqueteUseCase } from "@/service/enquete/getResultadoEnqueteUseCase";
import { useRoute } from "@react-navigation/native";
import { useEffect, useState } from "react"
import { ResultadoEnquete } from "./types";

type Props = {
    params: { id: number };
    getResultadoEnqueteUseCase: ReturnType<typeof getResultadoEnqueteUseCase>;
}

export function useEnqueteApuracaoViewmodel({
    params,
    getResultadoEnqueteUseCase
}: Props) {
    const [loading, setLoading] = useState<boolean>(false);
    const [resultado, setResultado] = useState<ResultadoEnquete>();

    useEffect(() => {
        async function fetchData() {
            try {
                setLoading(true);
                const data = await getResultadoEnqueteUseCase.exec({ id: params.id });

                const resultadoComPorcentagem: ResultadoEnquete = {
                    ...data,
                    resultado: data.resultado.map(item => {
                        const porcentagem = data.totalVotos > 0
                            ? (item.qtdeVotos / data.totalVotos) * 100
                            : 0;

                        return {
                            ...item,
                            porcentagem: Number(porcentagem.toFixed(2))
                        };
                    })
                };

                setResultado(resultadoComPorcentagem);
            } catch (error) {
                console.error("Erro ao buscar resultado da enquete:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, []);


    return {
        loading,
        resultado,
    }
}