import { AxiosAdapter } from "@/infra/http/axiosAdapter"

import { UsernameSenhaView } from "./view"
import { sendVerificationCodeUseCase } from "@/service/auth/sendVerificationCodeUseCase"
import RecuperarSenhaViewModel from "./viewmodel"
import UsernameSenhaViewmodel from "./viewmodel"

export function UsernameSenha() {
  const methods = UsernameSenhaViewmodel()
  // sendVerificationCodeUseCase: sendVerificationCodeUseCase(AxiosAdapter()),
  return <UsernameSenhaView {...methods} />
}
