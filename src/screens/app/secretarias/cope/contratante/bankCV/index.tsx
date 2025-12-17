import React from "react"
import { BankCVView } from "./view"
import { useBankCVViewModel } from "./viewmodel"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { listCvsUseCase } from "@/service/cv/listCvsUseCase"

export default function BankCVScreen() {
  const methods = useBankCVViewModel({ listCvsUseCase: listCvsUseCase(AxiosAdapter()) })
  return <BankCVView {...methods} />
}
