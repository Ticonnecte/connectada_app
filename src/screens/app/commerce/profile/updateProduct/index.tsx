import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { CommerceProfileUpdateProductView } from "./view"
import { CommerceProfileUpdateProductViewModel } from "./viewmodel"

import { PageParams } from "@/types/navigation"
import { useRoute } from "@react-navigation/native"
import React from "react"
import { updateProductUseCase } from "@/service/comercio/produto/updateProductUseCase"

export function CommerceProfileUpdateProductScreen() {
	const {
		params: { id, produto },
	} = useRoute<PageParams<"CommerceProfileUpdateProduct">>()

	const methods = CommerceProfileUpdateProductViewModel({
		updateProductUseCase: updateProductUseCase(AxiosAdapter()),
		produto: produto,
	})

	return <CommerceProfileUpdateProductView {...methods} />
}
