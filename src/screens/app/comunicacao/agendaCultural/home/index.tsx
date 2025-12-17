import React from "react"
import { useAgendaCulturalViewModel } from "./viewmodel"
import { AgendaCulturalView } from "./view"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { agendaCulturalGetFilteredUseCase } from "@/service/agendaCultural/getFilteredUseCase"

export default function AgendaCulturalScreen() {

  const methods = useAgendaCulturalViewModel({
    agendaCulturalGetFilteredUseCase: agendaCulturalGetFilteredUseCase(AxiosAdapter())
  })

  return <AgendaCulturalView {...methods} />
}
