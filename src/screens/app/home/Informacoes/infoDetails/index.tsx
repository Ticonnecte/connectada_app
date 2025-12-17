import { PageParams } from "@/types/navigation"
import { useRoute } from "@react-navigation/native"
import React from "react"
import { InfoDetailsView } from "./view"
import useInfoDetailsViewModel from "./viewmodel"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { getOneInformacaoUseCase } from "@/service/categoriaInfo/getOneInformacaoUseCase"

export default function InfoDetailsScreen() {
	const {
		params: { id },
	} = useRoute<PageParams<"InfoDetails">>()
	const viewModel = useInfoDetailsViewModel({ id, getOneInformacaoUseCase: getOneInformacaoUseCase(AxiosAdapter()) })
	return <InfoDetailsView viewModel={viewModel} />
}
