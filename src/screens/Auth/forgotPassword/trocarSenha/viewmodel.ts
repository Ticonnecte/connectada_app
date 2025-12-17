import { useToastify } from "@/hooks/useToastify/provider"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import useSessionStore from "@/store/session"
import { resetPasswordSchemaType } from "./types"
import { resetPasswordSchema } from "./schema"
import { resetPasswordUseCase } from "@/service/auth/resetPasswordUseCase"
import { sessionLocalStorage } from "@/infra/localStorage/sessionLocalStorage"
import { deviceType } from "expo-device"
import { useNavigation } from "@react-navigation/native"
import { useEffect } from "react"

interface ForgotPasswordViewmodelProps {
  code: string
  username: string
  resetPasswordUseCase: ReturnType<typeof resetPasswordUseCase>
}

export default function ForgotPasswordViewmodel({
  resetPasswordUseCase,
  code,
  username,
}: ForgotPasswordViewmodelProps) {
  const { toast } = useToastify()
  const { navigate } = useNavigation()
  const { setIsLoading: setIsSubmitting, isLoading: isSubmitting } = useSessionStore()

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<resetPasswordSchemaType>({
    resolver: zodResolver(resetPasswordSchema),
  })

  useEffect(() => {
    renderSession()
  }, [])

  async function renderSession() {
    const session = await sessionLocalStorage.getSession()
    console.log("Dados do usuário: ")
    console.log(username)
    console.log(code)
    console.log(session.device.device_id)
    console.log(session.device.device_name)
    console.log(session.device.device_type)
  }

  async function onSubmit(data: resetPasswordSchemaType) {
    const session = await sessionLocalStorage.getSession()
    try {
      setIsSubmitting(true)
      await resetPasswordUseCase.exec({
        userName: username,
        code: code,
        newPassword: data.confirmPassword,
        deviceId: session.device.device_id,
        deviceName: session.device.device_name,
        deviceType: session.device.device_type,
      })
      toast.success("Senha foi trocada com sucesso!")
      navigate("Login")
    } catch (error: any) {
      toast.error(error.message || "Erro ao trocar a senha, tente novamente!")
    } finally {
      setIsSubmitting(false)
    }
  }
  return { form: { handleSubmit: handleSubmit(onSubmit), errors, control, isSubmitting } }
}
