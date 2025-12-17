import { useNavigation } from "@react-navigation/native"
import { NotificationSchema } from "./schema"
import { NotificationSchemaType } from "./type"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

export function useNotificationsViewModel() {
  const { navigate } = useNavigation()

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<NotificationSchemaType>({
    resolver: zodResolver(NotificationSchema),
    defaultValues: { notificationsOn: true },
  })

  return { form: { errors, control } }
}
