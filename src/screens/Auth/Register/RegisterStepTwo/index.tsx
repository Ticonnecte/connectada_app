import { useRoute } from "@react-navigation/native"
import { RegisterStepTwoView } from "./view"
import { useRegisterStepTwoViewmodel } from "./viewmodel"
import { PageParams } from "@/types/navigation"
import { sendVerificationCodeUseCase } from "@/service/auth/sendVerificationCodeUseCase"
import { verifyAccountUseCase } from "@/service/auth/verifyAccountUseCase"
import { AxiosAdapter } from "@/infra/http/axiosAdapter"

export function RegisterStepTwo() {
  const {
    params: { username },
  } = useRoute<PageParams<"RegisterStepTwo">>()

  const httpClient = AxiosAdapter()

  const methods = useRegisterStepTwoViewmodel({
    username: username,
    sendVerificationCodeUseCase: sendVerificationCodeUseCase(httpClient),
    verifyAccountUseCase: verifyAccountUseCase(httpClient),
  })
  return <RegisterStepTwoView {...methods} />
}
