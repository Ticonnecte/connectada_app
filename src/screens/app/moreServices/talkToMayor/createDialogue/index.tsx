import React from "react"
import { CreateDialogueView } from "./view"
import { useCreateDialogueViewModel } from "./viewmodel"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { createDialogueUseCase } from "@/service/dialogo/createDialogueUseCase"
import { searchAddressUseCase } from "@/service/endereco/searchAddressUseCase"
import { selectPlaceByGPlaceIdUseCase } from "@/service/endereco/selectPlaceByGPlaceIdUseCase"
import { listAllSecretariasUseCase } from "@/service/secretaria/listAllSecretariasUseCase"
import { PageParams } from "@/types/navigation"
import { useRoute } from "@react-navigation/native"
import { getOnePreConfigUseCase } from "@/service/dialogo/getOnePreConfigUseCase"

export default function CreateDialogueScreen() {
  const {
    params: { id },
  } = useRoute<PageParams<"CreateDialogue">>()

  const methods = useCreateDialogueViewModel({
    listAllSecretariasUseCase: listAllSecretariasUseCase(AxiosAdapter()),
    searchAddressUseCase: searchAddressUseCase(AxiosAdapter()),
    selectPlaceByGPlaceIdUseCase: selectPlaceByGPlaceIdUseCase(AxiosAdapter()),
    createDialogueUseCase: createDialogueUseCase(AxiosAdapter()),
    getOnePreConfigUseCase: getOnePreConfigUseCase(AxiosAdapter()),
    id,
  })
  return <CreateDialogueView {...methods} />
}
