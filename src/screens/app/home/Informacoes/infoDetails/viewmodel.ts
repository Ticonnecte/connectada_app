import { useInfinitePagination } from "@/hooks/useInfinitePagination"
import { queryKeys } from "@/lib/react-query"
import { InfoList } from "@/service/categoriaInfo/getCategoriasAtivasUseCase"
import { getOneInformacaoUseCase } from "@/service/categoriaInfo/getOneInformacaoUseCase"
import { listNewsUseCase } from "@/service/noticia/listNewsUseCase"
import { useQuery } from "@tanstack/react-query"
import { useState } from "react"
import { TypeOf } from "zod"

interface useInfoDetailsModelProps {
	id: string
	getOneInformacaoUseCase: ReturnType<typeof getOneInformacaoUseCase>
}

export default function useInfoDetailsViewModel({ id, getOneInformacaoUseCase }: useInfoDetailsModelProps) {
	const {
		data: info,
		isFetching,
		error,
	} = useQuery<InfoList>({
		queryKey: [queryKeys.getOneInformacao, id],
		queryFn: async () => {
			console.log("🔍 Buscando dados para a informação com ID:", id)
			try {
				return await getOneInformacaoUseCase.exec({ id: id })
			} catch (err) {
				console.error("Erro ao buscar dados da notícia:", err)
				throw err
			}
		},
		enabled: !!id, // Garantir que só vai buscar se newsId estiver definido
	})

	return { info, isFetching, error }
}
