import React from "react"
import { SeeVacanciesDetailsView } from "./view"
import { useSeeVacanciesDetailsViewModel } from "./viewmodel"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { getOneVagaUseCase } from "@/service/vagas/getOneVagaUseCase"
import { useRoute } from "@react-navigation/native"
import { string } from "zod"

export default function SeeVacanciesDetailsScreen() {
  const route = useRoute()
  const { id } = route.params as { id: number }

  const methods = useSeeVacanciesDetailsViewModel({
    getOneVagaUseCase: getOneVagaUseCase(AxiosAdapter()),
    id,
  })
  return <SeeVacanciesDetailsView {...methods} />
}
