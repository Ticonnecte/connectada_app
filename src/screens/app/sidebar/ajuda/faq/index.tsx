import React from "react"
import { useFaqViewModel } from "./viewmodel"
import { FaqView } from "./view"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { atualizarPerfilUseCase } from "@/service/user/atualizarPerfilUseCase"

export default function FaqScreen() {
  const methods = useFaqViewModel()
  return <FaqView {...methods} />
}
