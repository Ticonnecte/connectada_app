import { HttpClient } from "@/types/interfaces/HttpClient"
import { useInfiniteQuery, useQuery } from "@tanstack/react-query"
import { categorias, news, useNewsService } from "@/service/news"
import { queryKeys } from "@/lib/react-query"
import { useInfinitePagination } from "@/hooks/useInfinitePagination"
import { listNewsUseCase } from "@/service/noticia/listNewsUseCase"
import { useEffect, useState } from "react"

interface useNewsModelProps {
	listNewsUseCase: ReturnType<typeof listNewsUseCase>
}

export default function useNewsViewModel({ listNewsUseCase }: useNewsModelProps) {
	const [search, setSearch] = useState("")
	const newsState = useInfinitePagination({
		initialPageParam: 1,
		queryKey: [queryKeys.listNewsHome, search],
		queryFn: async ({ page, limit }) => {
			const response = await listNewsUseCase.exec({ page: page, pageSize: limit, search: search })

			return {
				data: response.data,
				nextPage: page + 1,
				totalPages: Math.ceil(response.totalRows / limit),
				totalItems: response.totalRows,
			}
		},
	})

	return {
		search: { value: search, set: setSearch },
		newsState,
	}
}
