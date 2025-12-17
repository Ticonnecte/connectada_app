import { AxiosAdapter } from "@/infra/http/axiosAdapter"

import { RecuperarSenhaView } from "./view"
import { sendVerificationCodeUseCase } from "@/service/auth/sendVerificationCodeUseCase"
import RecuperarSenhaViewModel from "./viewmodel"
import { PageParams } from "@/types/navigation"
import { useRoute } from "@react-navigation/native"
import { verifyAccountUseCase } from "@/service/auth/verifyAccountUseCase"

export function RecuperarSenha() {
  const {
    params: { username },
  } = useRoute<PageParams<"PasswordCode">>()

  const httpClient = AxiosAdapter()

  const methods = RecuperarSenhaViewModel({
    sendVerificationCodeUseCase: sendVerificationCodeUseCase(httpClient),
    verifyAccountUseCase: verifyAccountUseCase(httpClient),
    username,
  })
  return <RecuperarSenhaView {...methods} />
}
