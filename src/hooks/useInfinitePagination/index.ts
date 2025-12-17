import { useInfiniteQuery } from "@tanstack/react-query"
import { useState } from "react"

type UseInfinitePaginationProps<T> = {
	initialPageParam?: number
	queryKey: string | unknown[]
	queryFn: (params: {
		page: number
		limit: number
	}) => Promise<{ data: T[]; totalPages: number; totalItems?: number; nextPage: number }>
	limit?: number
	refetchInterval?: number | false
}

export function useInfinitePagination<T>({
	initialPageParam = 1,
	queryKey,
	queryFn,
	limit = 10,
	refetchInterval = false,
}: UseInfinitePaginationProps<T>) {
	const [total, setTotal] = useState(0)
	const [isLoadingRefresh, setIsLoadingRefresh] = useState(false)
	const { data, isPending, fetchNextPage, hasNextPage, isFetchingNextPage, refetch, error } = useInfiniteQuery({
		initialPageParam,
		queryKey: Array.isArray(queryKey) ? queryKey : [queryKey],
		queryFn: async ({ pageParam = 1 }) => {
			const response = await queryFn({ page: pageParam, limit })
			if (total != response.totalItems) setTotal(response?.totalItems ?? 0)
			return response
		},

		getNextPageParam: (lastPage) => (lastPage.nextPage < lastPage.totalPages ? lastPage.nextPage : undefined),
		refetchInterval,
	})

	const flatData: T[] = data?.pages.flatMap((page) => page.data) || []

	const handleEndReached = () => {
		if (hasNextPage && !isFetchingNextPage) {
			fetchNextPage()
		}
	}

	const handleRefresh = async () => {
		if (isLoadingRefresh) return
		setIsLoadingRefresh(true)
		await refetch()
		setIsLoadingRefresh(false)
	}

	return {
		list: flatData,
		total,
		isPending,
		isLoadingRefresh,
		handleRefresh,
		isFetchingNextPage,
		fetchNextPage,
		hasNextPage,
		refetch,
		handleEndReached,
		error,
	}
}
