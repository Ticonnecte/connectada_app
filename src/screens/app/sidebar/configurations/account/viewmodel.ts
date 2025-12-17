import { useNavigation } from "@react-navigation/native"
import { AccountSchemaType } from "./types"
import { AccountSchema } from "./schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import useSessionStore from "@/store/session"
import { useEffect } from "react"

export function useAccountViewModel() {
  const { navigate } = useNavigation()
  const { user } = useSessionStore()
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<AccountSchemaType>({
    resolver: zodResolver(AccountSchema),
    defaultValues: { username: user.userName, email: user.email },
  })

  function onSubmit(data: AccountSchemaType) {
    // navigate("")
  }

  return { form: { handleSubmit: handleSubmit(onSubmit), errors, control } }
}
