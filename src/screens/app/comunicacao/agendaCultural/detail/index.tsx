import React from "react"
import { useAgendaCulturalDetailViewModel } from "./viewmodel"
import { AgendaCulturalDetailView } from "./view"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { agendaCulturalGetOneUseCase } from "@/service/agendaCultural/getOneUseCase"
import { useRoute } from "@react-navigation/native"

export default function AgendaCulturalDetailScreen() {
  const route = useRoute()
  const { id } = route.params as { id: string }

  const methods = useAgendaCulturalDetailViewModel({
    id,
    agendaCulturalGetOneUseCase: agendaCulturalGetOneUseCase(AxiosAdapter())
  })

  return <AgendaCulturalDetailView {...methods} />
}
