import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { registerStepThreeSchema } from "./schema"
import { registerStepThreeSchemaType } from "./types"
import { useNavigation } from "@react-navigation/native"
import { useEffect, useMemo } from "react"
import { sendVerificationCodeUseCase } from "@/service/auth/sendVerificationCodeUseCase"
import { servicoEnvioMsgEnum } from "@/config/constants"
import { useToastify } from "@/hooks/useToastify/provider"
import { verifyAccountUseCase } from "@/service/auth/verifyAccountUseCase"
import { sessionLocalStorage } from "@/infra/localStorage/sessionLocalStorage"
import useSessionStore from "@/store/session"

interface useRegisterStepTwoViewmodelProps {
  username: string
  sendVerificationCodeUseCase: ReturnType<typeof sendVerificationCodeUseCase>
  verifyAccountUseCase: ReturnType<typeof verifyAccountUseCase>
}

export function useRegisterStepTwoViewmodel({
  username,
  sendVerificationCodeUseCase,
  verifyAccountUseCase,
}: useRegisterStepTwoViewmodelProps) {
  const navigator = useNavigation()

  const { isLoading, setIsLoading, setSession } = useSessionStore()

  const { toast } = useToastify()

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<registerStepThreeSchemaType>({
    resolver: zodResolver(registerStepThreeSchema),
  })

  async function onSubmit(data: registerStepThreeSchemaType) {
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
      toast.success("Conta criada com sucesso.")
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

      setSession(session)

      await sessionLocalStorage.setSession(session)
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

  return { form: { handleSubmit: handleSubmit(onSubmit), errors, control, isLoading } }
}
