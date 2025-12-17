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
import { verifyAccountStore } from "@/store/forms/verifyAccountStore"
import { registerStepThreeSchema } from "../../Register/RegisterStepTwo/schema"
import { registerStepThreeSchemaType } from "../../Register/RegisterStepTwo/types"

import { verifyAccountUseCase } from "@/service/auth/verifyAccountUseCase"
import { forgotPasswordSchemaType } from "./types"
import { forgotPasswordSchema } from "./schema"

interface RecuperarSenhaViewmodelProps {
  sendVerificationCodeUseCase: ReturnType<typeof sendVerificationCodeUseCase>
  username: string
  verifyAccountUseCase: ReturnType<typeof verifyAccountUseCase>
}

export default function RecuperarSenhaViewModel({
  sendVerificationCodeUseCase,
  username,
  verifyAccountUseCase,
}: RecuperarSenhaViewmodelProps) {
  const { navigate } = useNavigation()

  const { isLoading, setIsLoading, setSession } = useSessionStore()

  const { toast } = useToastify()

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<forgotPasswordSchemaType>({
    resolver: zodResolver(forgotPasswordSchema),
  })

  async function onSubmit(data: forgotPasswordSchemaType) {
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
      toast.success("Código correto!")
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

      // setSession(session)    Gostaria de ter usado o setSession para pegar o userName na outra tela ao invés de passar o username como props mas ao usar o setSession ele loga automaticamente
      navigate("PasswordConfirm", { code: data.codigo, username: session.userName })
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
    console.log("Telefone chamado é: ", username)
    handleSendVerificationCode()
  }, [])

  return { form: { handleSubmit: handleSubmit(onSubmit), errors, control, isSubmitting: isLoading } }
}
