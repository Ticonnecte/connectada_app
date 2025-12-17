import React from "react"
import { useEmailHelpViewModel } from "./viewmodel"
import { EmailHelpView } from "./view"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { atualizarPerfilUseCase } from "@/service/user/atualizarPerfilUseCase"

export default function EmailHelpScreen() {
  const methods = useEmailHelpViewModel()
  return <EmailHelpView {...methods} />
}
