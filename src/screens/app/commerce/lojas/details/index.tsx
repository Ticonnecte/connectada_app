import { CormecioLojaDetailsView } from "./view"
import { CormecioLojaDetailsViewModel } from "./viewmode"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { PageParams } from "@/types/navigation"
import { useRoute } from "@react-navigation/native"
import { getOneComercioUseCase } from "@/service/comercio/comercioLoja/getOneComercioUseCase"
import { getFilteredProductsUseCase } from "@/service/comercio/getFilteredProductsUseCase"

export function CormecioLojaDetails() {
	const {
		params: { id },
	} = useRoute<PageParams<"CommerceLojaDetails">>()

	const methods = CormecioLojaDetailsViewModel({
		getOneComercioUseCase: getOneComercioUseCase(AxiosAdapter()),
		getFilteredProductsUseCase: getFilteredProductsUseCase(AxiosAdapter()),
		id: id,
	})
	return <CormecioLojaDetailsView {...methods} />
}
