import React from "react"
import { MyCVView } from "./view"
import { useMyCVViewModel } from "./viewmodel"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { createCvUseCase } from "@/service/cv/createCvUseCase"
import { getMyCvUseCase } from "@/service/cv/getMyCvUseCase"
import { setoresListUseCase } from "@/service/sugestaoList/setoresListUseCase"
import { competenciasListUseCase } from "@/service/sugestaoList/competenciaListUseCase"
import { funcoesListUseCase } from "@/service/sugestaoList/funcaoListUseCase"
import { habilidadesListUseCase } from "@/service/sugestaoList/habilidadesListUseCase"

export default function MyCVScreen() {
  const methods = useMyCVViewModel({
    createCvUseCase: createCvUseCase(AxiosAdapter()),
    getMyCvUseCase: getMyCvUseCase(AxiosAdapter()),
    setoresListUseCase: setoresListUseCase(AxiosAdapter()),
    competenciasListUseCase: competenciasListUseCase(AxiosAdapter()),
    habilidadesListUseCase: habilidadesListUseCase(AxiosAdapter()),
    funcoesListUseCase: funcoesListUseCase(AxiosAdapter()),
  })
  return <MyCVView {...methods} />
}
