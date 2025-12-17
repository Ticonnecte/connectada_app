import React from "react"
import { MayorView } from "./view"
import { useMayorViewModel } from "./viewmodel"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { getAllPreConfigUseCase } from "@/service/dialogo/getAllPreConfigUseCase"

export default function MayorScreen() {
  const methods = useMayorViewModel({ getAllPreConfigUseCase: getAllPreConfigUseCase(AxiosAdapter()) })
  return <MayorView {...methods} />
}
