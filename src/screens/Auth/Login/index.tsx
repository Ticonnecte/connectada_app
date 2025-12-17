import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { LoginView } from "./view"
import useLoginViewModel from "./viewmodel"
import { loginUseCase } from "@/service/auth/loginUseCase"

export default function Login() {
  const httpClient = AxiosAdapter()

  const methods = useLoginViewModel({ loginUseCase: loginUseCase(httpClient) })
  return <LoginView {...methods} />
}
