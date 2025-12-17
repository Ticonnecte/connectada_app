import React from "react"
import { CreateVacanciesStepTwoView } from "./view"
import { useCreateVacanciesStepTwoViewModel } from "./viewmodel"
import { searchAddressUseCase } from "@/service/endereco/searchAddressUseCase"
import { selectPlaceByGPlaceIdUseCase } from "@/service/endereco/selectPlaceByGPlaceIdUseCase"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"

export default function CreateVacanciesStepTwoScreen() {
  const methods = useCreateVacanciesStepTwoViewModel({
    searchAddressUseCase: searchAddressUseCase(AxiosAdapter()),
    selectPlaceByGPlaceIdUseCase: selectPlaceByGPlaceIdUseCase(AxiosAdapter()),
  })
  return <CreateVacanciesStepTwoView {...methods} />
}
