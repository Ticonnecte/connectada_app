import { zodResolver } from "@hookform/resolvers/zod"
import { useNavigation } from "@react-navigation/native"
import { useForm } from "react-hook-form"
import { ProfileSchema } from "./schema"
import { ProfileSchemaType } from "./types"
import { useQuery } from "@tanstack/react-query"
import { queryKeys } from "@/lib/react-query"
import useSessionStore from "@/store/session"
import { cpfApplyMask } from "@/utils/format/masks"
import { atualizarPerfilUseCase } from "@/service/user/atualizarPerfilUseCase"
import { useToastify } from "@/hooks/useToastify/provider"

interface useProfileViewModelProps {
  atualizarPerfilUseCase: ReturnType<typeof atualizarPerfilUseCase>
}

export function useProfileViewModel({ atualizarPerfilUseCase }: useProfileViewModelProps) {
  const { user, setIsLoading, isLoading, updateUser } = useSessionStore()
  const { navigate } = useNavigation();
  const { toast } = useToastify()

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<ProfileSchemaType>({
    resolver: zodResolver(ProfileSchema),
    defaultValues: {
      nome: user.nome,
      sobrenome: user.sobrenome ?? "",
      cpf: user.cpf ? cpfApplyMask(user.cpf) : "",
      rg: user.rg ?? "",

      orgaoExpedidor: user.orgaoExpedidor ?? "",
    },
  })

  console.log(user)

  async function onSubmit(data: ProfileSchemaType) {
    console.log(data)
    try {
      setIsLoading(true)

      const userAtualizado = {
        nome: data.nome,
        sobrenome: data.sobrenome,
        email: user.email!,
        cpf: data.cpf,
        orgaoExpedidor: data.orgaoExpedidor,
        telefone: user.telefone!,
        aceitaMsgWhastApp: true,
        rg: data.rg,
        key: user.id!,
      }

      await atualizarPerfilUseCase.exec(userAtualizado)

      reset({
        nome: "",
        sobrenome: "",
        cpf: "",
        rg: "",
        orgaoExpedidor: ""
      });

      toast.success("Perfil atualizado com sucesso")
      updateUser(userAtualizado)
      navigate("Home")
    } catch (error) {
      toast.error("Falha ao atualizar perfil, por favor tente mais tarde.")
    } finally {
      setIsLoading(false)
    }

    // navigate("")
  }

  return { form: { handleSubmit: handleSubmit(onSubmit), errors, control, isLoading } }
}
