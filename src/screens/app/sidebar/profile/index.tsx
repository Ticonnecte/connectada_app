import React from "react"
import { useProfileViewModel } from "./viewmodel"
import { ProfileView } from "./view"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { atualizarPerfilUseCase } from "@/service/user/atualizarPerfilUseCase"

export default function ProfileScreen() {
  const httpClient = AxiosAdapter()
  const methods = useProfileViewModel({ atualizarPerfilUseCase: atualizarPerfilUseCase(httpClient) })
  return <ProfileView {...methods} />
}
