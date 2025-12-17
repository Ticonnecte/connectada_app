import React from "react"
import { useEnquetesQuestionsViewModel } from "./viewmodel"
import { EnquetesQuestionsView } from "./view"
import { PageParams } from "@/types/navigation"
import { useRoute } from "@react-navigation/native"
import { getOneEnqueteUseCase } from "@/service/enquete/getOneEnqueteUseCase"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { responderEnqueteUseCase } from "@/service/enquete/responderEnqueteUseCase"

export default function EnquetesQuestionsScreen() {
  const {
    params: { id },
  } = useRoute<PageParams<"EnquetesQuestions">>()

  const methods = useEnquetesQuestionsViewModel({
    id,
    getOneEnqueteUseCase: getOneEnqueteUseCase(AxiosAdapter()),
    responderEnqueteUseCase: responderEnqueteUseCase(AxiosAdapter()),
  })

  return <EnquetesQuestionsView {...methods} />
}
