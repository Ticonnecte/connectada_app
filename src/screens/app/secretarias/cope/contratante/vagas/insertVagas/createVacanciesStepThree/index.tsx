import React from "react"
import { CreateVacanciesStepThreeView } from "./view"
import { useCreateVacanciesStepThreeViewModel } from "./viewmodel"
import { getFaixaSalarialUseCase } from "@/service/vagas/getFaixaSalarialUseCase"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { createVagaUseCase } from "@/service/vagas/createVagaUseCase"
import { editVagaUseCase } from "@/service/vagas/editVagaUseCase"

export default function CreateVacanciesStepThreeScreen() {
  const methods = useCreateVacanciesStepThreeViewModel({
    getFaixaSalarialUseCase: getFaixaSalarialUseCase(AxiosAdapter()),
    createVagaUseCase: createVagaUseCase(AxiosAdapter()),
    editVagaUseCase: editVagaUseCase(AxiosAdapter()),
  })
  return <CreateVacanciesStepThreeView {...methods} />
}
