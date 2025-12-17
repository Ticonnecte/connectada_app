import { zodResolver } from "@hookform/resolvers/zod"
import { useNavigation } from "@react-navigation/native"
import { useForm } from "react-hook-form"
import { ChangePasswordForm } from "./types"
import { changePassowrdSchema } from "./schema"
import { changePasswordUseCase } from "@/service/user/changePasswordUseCase"
import { toastifyReducer } from "@/hooks/useToastify/toastify.reducer"
import { useToastify } from "@/hooks/useToastify/provider"
import { useState } from "react"


type Props = {
  changePasswordUseCase: ReturnType<typeof changePasswordUseCase>
}

export function useChangePasswordViewmodel({ changePasswordUseCase }: Props) {
  const { toast } = useToastify()
  const { goBack } = useNavigation();

  const [loading, setLoading] = useState(false);
  const useFormChangePassword = useForm<ChangePasswordForm>({
    resolver: zodResolver(changePassowrdSchema),
  })

  const onSubmit = async (data: ChangePasswordForm) => {
    try {
      setLoading(true)
      await changePasswordUseCase.exec({
        OldPassword: data.password,
        NewPassword: data.newPassword
      })

      toast.success("Senha alterada com sucesso!");
      useFormChangePassword.reset()
      goBack();
    } catch (error) {
      toast.error("Erro ao alterar a senha. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }


  return {
    loading,
    useFormChangePassword,
    onSubmit
  }
}