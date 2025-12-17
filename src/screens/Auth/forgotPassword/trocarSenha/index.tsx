import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { ForgotPasswordView } from "./view"
import ForgotPasswordViewmodel from "./viewmodel"
import { resetPasswordUseCase } from "@/service/auth/resetPasswordUseCase"
import { PageParams } from "@/types/navigation"
import { useRoute } from "@react-navigation/native"

export function ForgotPassword() {
  const {
    params: { code, username },
  } = useRoute<PageParams<"PasswordConfirm">>()

  const methods = ForgotPasswordViewmodel({
    resetPasswordUseCase: resetPasswordUseCase(AxiosAdapter()),
    code,
    username,
  })
  return <ForgotPasswordView {...methods} />
}
