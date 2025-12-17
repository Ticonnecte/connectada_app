import { AxiosAdapter } from "@/infra/http/axiosAdapter";
import { ChangePasswordView } from "./view";
import { useChangePasswordViewmodel } from "./viewmodel";
import { changePasswordUseCase } from "@/service/user/changePasswordUseCase";

export default function ChangePasswordScreen() {
  const methods = useChangePasswordViewmodel({
    changePasswordUseCase: changePasswordUseCase(AxiosAdapter())
  });

  return <ChangePasswordView {...methods} />
}