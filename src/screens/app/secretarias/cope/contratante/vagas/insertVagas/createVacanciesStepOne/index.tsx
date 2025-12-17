import React from "react"
import { CreateVacanciesStepOneView } from "./view"
import { useCreateVacanciesStepOneViewModel } from "./viewmodel"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { getOneVagaUseCase } from "@/service/vagas/getOneVagaUseCase"
import { useRoute } from "@react-navigation/native"
import { PageParams } from "@/types/navigation"
import { competenciasListUseCase } from "@/service/sugestaoList/competenciaListUseCase"
import { funcoesListUseCase } from "@/service/sugestaoList/funcaoListUseCase"
import { habilidadesListUseCase } from "@/service/sugestaoList/habilidadesListUseCase"
import { setoresListUseCase } from "@/service/sugestaoList/setoresListUseCase"

export default function CreateVacanciesStepOneScreen() {
  const { params } = useRoute<PageParams<"CreateVacanciesStepOne">>()

  const methods = useCreateVacanciesStepOneViewModel({
    getOneVagaUseCase: getOneVagaUseCase(AxiosAdapter()),
    id: params?.id,
    competenciasListUseCase: competenciasListUseCase(AxiosAdapter()),
    funcoesListUseCase: funcoesListUseCase(AxiosAdapter()),
    habilidadesListUseCase: habilidadesListUseCase(AxiosAdapter()),
    setoresListUseCase: setoresListUseCase(AxiosAdapter()),
  })
  return <CreateVacanciesStepOneView {...methods} />
}
