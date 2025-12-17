import { HttpClient } from "@/types/interfaces/HttpClient"
import { useQuery } from "@tanstack/react-query"
import { useBannersService, Banners } from "@/service/Banner"
import { queryKeys } from "@/lib/react-query"
import { useMemo } from "react"
import { bannerItem } from "./types"

interface useBannersViewModelProps {
	httpClient: HttpClient
}

export default function useBannersViewModel({ httpClient }: useBannersViewModelProps) {
	const { getAllBanners } = useBannersService(httpClient)

	const {
		data: bannersList = [],
		isFetching,
		error,
	} = useQuery<Banners[]>({
		queryKey: [queryKeys.listBanners],
		queryFn: async () => {
			try {
				const response = await getAllBanners()
				return response.data // Retorna os banners
			} catch (err) {
				console.error("❌ Erro ao buscar banners:", err)
				throw err
			}
		},
	})

	const bannersListFormatted: bannerItem[] = useMemo(() => {
		return bannersList.map((item) => ({ img: item.imagemUrl, link: item.path }))
	}, [bannersList])

	return {
		bannersList: bannersListFormatted,
		isFetching,
		error,
	}
}
