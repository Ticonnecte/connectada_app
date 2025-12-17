import { sendVerificationCodeUseCase } from "@/service/auth/sendVerificationCodeUseCase"
import { verifyAccountUseCase } from "@/service/auth/verifyAccountUseCase"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"


import { ConfirmIdentityView } from "./view"
import { useConfirmIdentityViewmodel } from "./viewmodel"

export function ConfirmIdentityScreen() {
  const httpClient = AxiosAdapter()

  const methods = useConfirmIdentityViewmodel({
    sendVerificationCodeUseCase: sendVerificationCodeUseCase(httpClient),
    verifyAccountUseCase: verifyAccountUseCase(httpClient)
  })

  return <ConfirmIdentityView {...methods} />
}
