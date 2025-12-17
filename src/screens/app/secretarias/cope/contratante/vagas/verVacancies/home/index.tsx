import React from "react"
import { MyVacanciesView } from "./view"
import { useMyVacanciesViewModel } from "./viewmodel"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { getMinhasVagasUseCase } from "@/service/vagas/getMinhasVagasUseCaste"

export default function MyVacanciesScreen() {
  const methods = useMyVacanciesViewModel({ getMinhasVagasUseCase: getMinhasVagasUseCase(AxiosAdapter()) })
  return <MyVacanciesView {...methods} />
}
