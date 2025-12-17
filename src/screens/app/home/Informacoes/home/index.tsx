import { listNewsUseCase } from "@/service/noticia/listNewsUseCase"
import { InfoHomeView } from "./view"

import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import useInfoViewModel from "./viewmodel"
import { useRoute } from "@react-navigation/native"
import { PageParams } from "@/types/navigation"

export default function InfoScreen() {
	const {
		params: { info },
	} = useRoute<PageParams<"Infos">>()
	const viewModel = useInfoViewModel({ info })
	return <InfoHomeView viewModel={viewModel} />
}
