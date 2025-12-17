import React from "react"
import { useAjudaViewModel } from "./viewmodel"
import { AjudaView } from "./view"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { atualizarPerfilUseCase } from "@/service/user/atualizarPerfilUseCase"

export default function AjudaScreen() {
  const methods = useAjudaViewModel()
  return <AjudaView {...methods} />
}
