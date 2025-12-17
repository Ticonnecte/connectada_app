import { useInfinitePagination } from "@/hooks/useInfinitePagination"
import { queryKeys } from "@/lib/react-query"
import { InfoList } from "@/service/categoriaInfo/getCategoriasAtivasUseCase"
import { listNewsUseCase } from "@/service/noticia/listNewsUseCase"
import { useState } from "react"

interface useInfoModelProps {
	info: InfoList[]
}

export default function useInfoViewModel({ info }: useInfoModelProps) {
	const [search, setSearch] = useState("")

	return {
		search: { value: search, set: setSearch },
		info,
	}
}
