import React from "react"
import { SeeVacanciesView } from "./view"
import { useSeeVacanciesViewModel } from "./viewmodel"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"

export default function SeeVacanciesScreen() {
  const methods = useSeeVacanciesViewModel({ httpClient: AxiosAdapter() })
  return <SeeVacanciesView viewModel={methods} />
}
