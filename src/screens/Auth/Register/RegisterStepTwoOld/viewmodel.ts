import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { registerStepTwoSchema } from "./schema"
import { registerStepTwoSchemaType } from "./types"
import { useNavigation } from "@react-navigation/native"

export function useRegisterStepTwoViewmodel() {
  const navigator = useNavigation()
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<registerStepTwoSchemaType>({
    resolver: zodResolver(registerStepTwoSchema),
  })

  function onSubmit(data: registerStepTwoSchemaType) {
    console.log(data)
    navigator.navigate("RegisterStepThree")
  }

  return { form: { handleSubmit: handleSubmit(onSubmit), errors, control } }
}
