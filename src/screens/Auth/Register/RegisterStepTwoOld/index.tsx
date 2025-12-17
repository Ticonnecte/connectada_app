import { RegisterStepTwoView } from "./view"
import { useRegisterStepTwoViewmodel as useRegisterStepTwoViewmodelOld } from "./viewmodel"

export function RegisterStepTwoOld() {
  const methods = useRegisterStepTwoViewmodelOld()
  return <RegisterStepTwoView {...methods} />
}
