import React from "react"
import { useEnquetesViewModel } from "./viewmodel"
import { EnquetesView } from "./view"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { listEnqueteVigentesUseCase } from "@/service/enquete/listEnquetesVigentesUseCase"

export default function EnquetesScreen() {
  const methods = useEnquetesViewModel({
    listEnqueteVigentesUseCase: listEnqueteVigentesUseCase(AxiosAdapter()),
  })

  return <EnquetesView {...methods} />
}
