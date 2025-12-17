import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { CommerceProfileRegisterProductView } from "./view"
import { CommerceProfileRegisterProductViewModel } from "./viewmodel"
import { registerProductUseCase } from "@/service/comercio/produto/registerProductUseCase"
import { PageParams } from "@/types/navigation"
import { useRoute } from "@react-navigation/native"

export function CommerceProfileRegisterProductScreen() {
	const {
		params: { id },
	} = useRoute<PageParams<"CommerceProfileRegisterProduct">>()

	const methods = CommerceProfileRegisterProductViewModel({
		registerProductUseCase: registerProductUseCase(AxiosAdapter()),
		comercioId: id,
	})

	return <CommerceProfileRegisterProductView {...methods} />
}
