import React from "react"
import { useBlankViewModel } from "./viewmodel"
import { BlankView } from "./view"
import { useRoute } from "@react-navigation/native"
import { PageParams } from "@/types/navigation"
import { getOneSecretariaUseCase } from "@/service/secretaria/getOneSecretariaUseCase"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"

export default function BlankScreen() {
  const {
    params: { id },
  } = useRoute<PageParams<"BlankScreen">>()

  const methods = useBlankViewModel({
    id,
    getOneSecretariaUseCase: getOneSecretariaUseCase(AxiosAdapter()),
  })
  return <BlankView {...methods} />
}
