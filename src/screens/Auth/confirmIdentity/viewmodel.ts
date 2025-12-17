import { useToastify } from "@/hooks/useToastify/provider"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

import useSessionStore from "@/store/session"
import { loginUseCase } from "@/service/auth/loginUseCase"
import { servicoEnvioMsgEnum } from "@/config/constants"
import { sessionLocalStorage } from "@/infra/localStorage/sessionLocalStorage"
import { sendVerificationCodeUseCase } from "@/service/auth/sendVerificationCodeUseCase"
import { useNavigation } from "@react-navigation/native"
import { useEffect } from "react"
import { registerStepThreeSchema } from "../Register/RegisterStepTwo/schema"
import { registerStepThreeSchemaType } from "../Register/RegisterStepTwo/types"
import { verifyAccountStore } from "@/store/forms/verifyAccountStore"
import { verifyAccountUseCase } from "@/service/auth/verifyAccountUseCase"
import { ConfirmIdentitySchemaType } from "./types"
import { confirmIdentitySchema } from "./schema"

interface ConfirmIdentityViewmodelProps {
  sendVerificationCodeUseCase: ReturnType<typeof sendVerificationCodeUseCase>
  verifyAccountUseCase: ReturnType<typeof verifyAccountUseCase>
}

export function useConfirmIdentityViewmodel({
  sendVerificationCodeUseCase,
  verifyAccountUseCase
}: ConfirmIdentityViewmodelProps) {
  const { username } = verifyAccountStore()

  const { isLoading, setIsLoading, setSession } = useSessionStore()

  const { toast } = useToastify()

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ConfirmIdentitySchemaType>({
    resolver: zodResolver(confirmIdentitySchema),
  })

  async function onSubmit(data: ConfirmIdentitySchemaType) {
    const { device } = await sessionLocalStorage.getSession()
    try {
      setIsLoading(true)
      const response = await verifyAccountUseCase.exec({
        code: data.codigo,
        userName: username,
        deviceId: device.device_id,
        deviceName: device.device_name,
        deviceType: device.device_type,
      })

      const session = {
        id: response.id,
        nome: response.nome,
        sobrenome: response.sobrenome,
        email: response.email,
        telefone: response.telefone,
        rg: response.rg,
        cpf: response.cpf,
        orgaoExpedidor: response.orgaoExpedidor,
        bairroId: response.bairroId,
        bairroNome: response.bairroNome,

        userName: response.userName,
        token: response.access_token,
        refreshToken: response.refresh_token,
      }
      setSession(session);
      toast.success("Identidade confirmada! Bem-vindo de volta.")
    } catch (error) {
      toast.error((error as Error).message)
    } finally {
      setIsLoading(false)
    }
  }

  async function handleSendVerificationCode() {
    try {
      await sendVerificationCodeUseCase.exec({ userName: username, servicoEnvioMsg: servicoEnvioMsgEnum.whatsapp })
    } catch (error) {
      toast.error((error as Error).message)
    }
  }

  useEffect(() => {
    handleSendVerificationCode()
  }, [])

  return { form: { handleSubmit: handleSubmit(onSubmit), errors, control, isSubmitting: isLoading } }
}
