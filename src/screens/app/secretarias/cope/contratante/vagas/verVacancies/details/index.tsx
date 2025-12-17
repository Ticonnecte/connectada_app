import React from "react"
import { MyVacanciesDetailsView } from "./view"
import { useMyVacanciesDetailsViewModel } from "./viewmodel"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { getOneVagaUseCase } from "@/service/vagas/getOneVagaUseCase"
import { PageParams } from "@/types/navigation"
import { useRoute } from "@react-navigation/native"

export default function MyVacanciesDetailsScreen() {
  const {
    params: { id },
  } = useRoute<PageParams<"MyVacanciesDetails">>()

  const methods = useMyVacanciesDetailsViewModel({ getOneVagaUseCase: getOneVagaUseCase(AxiosAdapter()), id })
  return <MyVacanciesDetailsView {...methods} />
}
