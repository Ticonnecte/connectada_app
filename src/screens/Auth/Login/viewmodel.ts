import { useToastify } from "@/hooks/useToastify/provider"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { loginFormschemaType } from "./types"
import { loginFormschema } from "./scheme"
import { useState } from "react"

import useSessionStore from "@/store/session"
import { HttpClient } from "@/types/interfaces/HttpClient"
import { removeNonNumeric } from "@/utils/utils"
import { loginUseCase } from "@/service/auth/loginUseCase"
import { useNavigation } from "@react-navigation/native"
import { AuthErrorCode, getAuthErrorMessage } from "@/utils/errorApi"
import { verifyAccountStore } from "@/store/forms/verifyAccountStore"

interface useLoginViewModelProps {
  loginUseCase: ReturnType<typeof loginUseCase>
}

export default function useLoginViewModel({ loginUseCase }: useLoginViewModelProps) {
  const { navigate } = useNavigation()
  const { toast } = useToastify()
  const { setIsLoading: setIsSubmitting, isLoading: isSubmitting } = useSessionStore()
  const { set } = verifyAccountStore();

  function handleRecuperarSenha() {
    navigate("PasswordUsername")
  }

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<loginFormschemaType>({
    resolver: zodResolver(loginFormschema),
  })

  async function onSubmit(data: loginFormschemaType) {

    try {
      setIsSubmitting(true)
      await loginUseCase.login(55 + removeNonNumeric(data.numeroDeCelular), data.password)

      toast.success("Login realizado com sucesso!")
    } catch (error: any) {

      const messageError = getAuthErrorMessage(error.message)
      if (error.message === AuthErrorCode.PhoneVerificationRequired) {
        set({ username: `${55}${removeNonNumeric(data.numeroDeCelular)}` });
        toast.error(messageError);

        navigate("ConfirmIdentity");
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    form: {
      isLoading: isSubmitting,
      onSubmit: handleSubmit(onSubmit),
      control,
      errors,
    },
    handleRecuperarSenha,
  }
}
