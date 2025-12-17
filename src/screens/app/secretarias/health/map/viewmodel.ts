import { Coordenadas, unidadesDeSaude, unidadesdeSaudeList, useHealthService } from "@/service/health"
import { HttpClient } from "@/types/interfaces/HttpClient"
import { useQuery } from "@tanstack/react-query"
import { useMemo } from "react"
import { calcularCentro, verificarStatusUnidade } from "./utils"
import { InfoText } from "./cardHealthMap/styles"

interface useHealthMapViewModelProps {
  httpClient: HttpClient
}

export function useHealthMapViewModel({ httpClient }: useHealthMapViewModelProps) {
  const { getAllLocationHospital } = useHealthService(httpClient)

  //Alterado para receber os dados do GetAll, mas não há nenhum hospital cadastrado no getAll
  const { data: marks = [], isFetching } = useQuery<unidadesdeSaudeList>({
    queryKey: ["healthLocations"],
    queryFn: async () => {
      const response = await getAllLocationHospital()
      console.log("dados dos hospitais: ", response)

      return response
      // return response.data
    },
  })

  const centro = useMemo(() => {
    const coordenadas = marks.map((unidade) => unidade.coordenadas)
    const centro = calcularCentro(coordenadas)

    return centro
  }, [marks])

  const marksFormated = useMemo(() => {
    return marks.map((unidade) => {
      const isOpen = verificarStatusUnidade(unidade.horarioFuncionamentoInicio, unidade.horarioFuncionamentoFinal)
      return {
        id: unidade.id,
        isOpen,
        enderecoCompleto: unidade.enderecoCompleto,
        imagemUrl: unidade.imagemUrl,
        acessibilidade: unidade.acessibilidade,
        coordenadas: unidade.coordenadas,
        InfoText: `${isOpen ? "Aberto" : "Fechado"} ${unidade.horarioFuncionamentoInicio?.substring(
          0,
          5
        )}-${unidade.horarioFuncionamentoFinal?.substring(0, 5)}`,
      }
    })
  }, [marks])

  return { marks: marksFormated, isLoading: isFetching, centro }
}
