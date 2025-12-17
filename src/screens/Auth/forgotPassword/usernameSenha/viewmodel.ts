import { useToastify } from "@/hooks/useToastify/provider"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

import useSessionStore from "@/store/session"
import { sessionLocalStorage } from "@/infra/localStorage/sessionLocalStorage"
import { useNavigation } from "@react-navigation/native"
import { verifyAccountStore } from "@/store/forms/verifyAccountStore"
import { usernamePasswordSchema } from "./schema"
import { usernamePasswordSchemaType } from "./types"
import { removeNonNumeric } from "@/utils/utils"

export default function UsernameSenhaViewmodel() {
  const { navigate } = useNavigation()
  const { isLoading, setIsLoading, setSession } = useSessionStore()
  const { toast } = useToastify()

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<usernamePasswordSchemaType>({
    resolver: zodResolver(usernamePasswordSchema),
  })

  async function onSubmit(data: usernamePasswordSchemaType) {
    // const { device } = await sessionLocalStorage.getSession()
    try {
      setIsLoading(true)

      navigate("PasswordCode", { username: "55" + removeNonNumeric(data.numeroDeCelular) })
    } catch (error) {
      toast.error((error as Error).message)
    } finally {
      setIsLoading(false)
    }
  }

  return { form: { handleSubmit: handleSubmit(onSubmit), errors, control, isSubmitting: isLoading } }
}
