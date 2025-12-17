import React from "react"
import { ListDialoguesView } from "./view"
import useListDialoguesViewModel from "./viewmodel"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { ListDialogueUseCase } from "@/service/dialogo/ListDialogueUseCase"

export default function ListDialoguesScreen() {
  const methods = useListDialoguesViewModel({ ListDialogueUseCase: ListDialogueUseCase(AxiosAdapter()) })
  return <ListDialoguesView viewModel={methods} />
}
