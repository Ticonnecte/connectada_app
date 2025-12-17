import React from "react"
import { BankCvDetailsView } from "./view"
import { useBankCvDetailsViewModel } from "./viewmodel"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { getOneCvUseCase } from "@/service/cv/getOneCvUseCase"
import { PageParams } from "@/types/navigation"
import { useRoute } from "@react-navigation/native"

export default function BankCvDetailsScreen() {
  const {
    params: { id },
  } = useRoute<PageParams<"BankCvDetails">>()

  const methods = useBankCvDetailsViewModel({ getOneCvUseCase: getOneCvUseCase(AxiosAdapter()), id })
  return <BankCvDetailsView {...methods} />
}
