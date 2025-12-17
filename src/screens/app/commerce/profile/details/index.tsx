import { getOneComercioUseCase } from "@/service/comercio/comercioLoja/getOneComercioUseCase"
import { CommerceProfileDetailsView } from "./view"
import { CommerceProfileDetailsViewModel } from "./viewmodel"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { PageParams } from "@/types/navigation"
import { useRoute } from "@react-navigation/native"
import { deleteMyCommercesUseCase } from "@/service/comercio/deleteMyCommerceUseCase"
import { getFilteredProductsUseCase } from "@/service/comercio/getFilteredProductsUseCase"
import { deleteProductUseCase } from "@/service/comercio/produto/deleteProductUseCase"

export function CommerceProfileDetailsScreen() {
	const {
		params: { id },
	} = useRoute<PageParams<"CommerceProfileDetails">>()

	const methods = CommerceProfileDetailsViewModel({
		deleteMyCommercesUseCase: deleteMyCommercesUseCase(AxiosAdapter()),
		deleteProductUseCase: deleteProductUseCase(AxiosAdapter()),
		getOneComercioUseCase: getOneComercioUseCase(AxiosAdapter()),
		getFilteredProductsUseCase: getFilteredProductsUseCase(AxiosAdapter()),
		id,
	})

	return <CommerceProfileDetailsView {...methods} />
}
