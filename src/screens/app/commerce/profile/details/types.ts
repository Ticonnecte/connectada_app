import { getOneComercioUseCase } from "@/service/comercio/comercioLoja/getOneComercioUseCase"
import { deleteMyCommercesUseCase } from "@/service/comercio/deleteMyCommerceUseCase"
import { deleteProductUseCase } from "@/service/comercio/produto/deleteProductUseCase"
import { getFilteredProductsUseCase } from "@/service/comercio/getFilteredProductsUseCase"

export type CommerceProfileDetailsViewModelProps = {
	id: string
	deleteMyCommercesUseCase: ReturnType<typeof deleteMyCommercesUseCase>
	getOneComercioUseCase: ReturnType<typeof getOneComercioUseCase>
	getFilteredProductsUseCase: ReturnType<typeof getFilteredProductsUseCase>
	deleteProductUseCase: ReturnType<typeof deleteProductUseCase>
}
