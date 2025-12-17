import React from "react"
import { usePesquisaViewModel } from "./viewmodel"
import { PesquisaView } from "./view"
import { listPesquisasVigentesUseCase } from "@/service/pesquisa/listPesquisasVigentesUseCase"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"

export default function PesquisaScreen() {
  const methods = usePesquisaViewModel({
    listPesquisasVigentesUseCase: listPesquisasVigentesUseCase(AxiosAdapter()),
  })

  return <PesquisaView {...methods} />
}
