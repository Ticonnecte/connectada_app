import { AxiosAdapter } from "@/infra/http/axiosAdapter"
import { RegisterStepOneView } from "./view"
import { useRegisterStepOneViewmodel } from "./viewmodel"
import { useAddressService } from "@/service/address"
import { registerUseCase } from "@/service/auth/registerUseCase"

export function RegisterStepOne() {
  const httpClient = AxiosAdapter()
  const methods = useRegisterStepOneViewmodel({
    registerUseCase: registerUseCase(httpClient),
    useAddressService: useAddressService(httpClient),
  })
  return <RegisterStepOneView {...methods} />
}
