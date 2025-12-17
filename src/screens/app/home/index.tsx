import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { HomeScreenView } from "./Home.view"
import { useHomeViewModel } from "./Home.viewmodel"
import { getOrdemHomeUseCase } from "@/service/secretaria/getOrdemHomeUseCase"
import { listNewsUseCase } from "@/service/noticia/listNewsUseCase"
import { getCategoriasAtivasUseCase } from "@/service/categoriaInfo/getCategoriasAtivasUseCase"

export function HomeScreen() {
	const methods = useHomeViewModel({
		getOrdemHomeUseCase: getOrdemHomeUseCase(AxiosAdapter()),
		listNewsUseCase: listNewsUseCase(AxiosAdapter()),
		getCategoriaAtivasUseCase: getCategoriasAtivasUseCase(AxiosAdapter()),
	})

	return <HomeScreenView {...methods} />
}
