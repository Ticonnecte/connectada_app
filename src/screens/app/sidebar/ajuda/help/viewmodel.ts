import { zodResolver } from "@hookform/resolvers/zod"
import { useNavigation } from "@react-navigation/native"
import { useForm } from "react-hook-form"

import { useQuery } from "@tanstack/react-query"
import { queryKeys } from "@/lib/react-query"
import useSessionStore from "@/store/session"
import { cpfApplyMask } from "@/utils/format/masks"
import { atualizarPerfilUseCase } from "@/service/user/atualizarPerfilUseCase"
import { useToastify } from "@/hooks/useToastify/provider"
import { Linking } from "react-native"
import { EmailHelpSchema, EmailHelpType } from "./schema"

export function useEmailHelpViewModel() {
  const {
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<EmailHelpType>({
    resolver: zodResolver(EmailHelpSchema),
    defaultValues: {
      assunto: "",
      mensagem: "",
    },
  })

  function onSubmit() {}

  return { form: { control, handleSubmit: handleSubmit(onSubmit), errors } }
}
