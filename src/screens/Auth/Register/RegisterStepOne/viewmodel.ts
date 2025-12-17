import { HttpClient } from "@/types/interfaces/HttpClient"
import { Search } from "lucide-react-native"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { registerStepOneSchema } from "./schema"
import { registerStepOneSchemaType } from "./types"
import { useNavigation } from "@react-navigation/native"
import { useEffect, useMemo, useState } from "react"
import { useAddressService } from "@/service/address"
import { useQuery } from "@tanstack/react-query"
import { queryKeys } from "@/lib/react-query"
import { removeNonNumeric } from "@/utils/utils"
import { useToastify } from "@/hooks/useToastify/provider"
import { config } from "@/config/environment"
import useSessionStore from "@/store/session"
import { registerUseCase } from "@/service/auth/registerUseCase"

interface useRegisterStepOneViewmodelProps {
  useAddressService: ReturnType<typeof useAddressService>
  registerUseCase: ReturnType<typeof registerUseCase>
}

export function useRegisterStepOneViewmodel({ useAddressService, registerUseCase }: useRegisterStepOneViewmodelProps) {
  const navigator = useNavigation()
  const { setIsLoading, isLoading: isLoadingForm } = useSessionStore()
  const { toast } = useToastify()

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<registerStepOneSchemaType>({
    resolver: zodResolver(registerStepOneSchema),
    defaultValues: { email: "", telefone: "", password: "", confirmPassword: "", naoMorador: false, bairro: 0 },
  })

  const isMorador = watch("naoMorador")

  async function onSubmit(data: registerStepOneSchemaType) {
    try {
      setIsLoading(true)
      const bairroId = data.naoMorador ? 0 : data.bairro
      const telefoneFormated = 55 + removeNonNumeric(data.telefone)
      await registerUseCase.exec({
        nome: data.primeiroNome,
        sobrenome: data.sobrenome,
        bairroId: bairroId,
        email: data.email,
        tenantId: config.TENANT_ID,
        telefone: telefoneFormated,
        password: data.password,
      })
      navigator.navigate("RegisterStepTwo", { username: telefoneFormated })
    } catch (error) {
      toast.error((error as Error).message)
    } finally {
      setIsLoading(false)
    }
  }

  const [search, setSearch] = useState("")
  function searchBairro(text: string) {
    setSearch(text)
  }

  const {
    data: bairrosList,
    isLoading: isLoadingBairros,
    isError: isErrorBairros,
  } = useQuery({ queryKey: [queryKeys.tenantBairros], queryFn: useAddressService.getBairros })

  const bairroList = useMemo(() => {
    return bairrosList?.filter((item) => item.label.includes(search)) ?? []
  }, [search, bairrosList])

  function handleCleanSearchBairro() {
    setSearch("")
  }

  return {
    form: {
      isLoadingPage: isLoadingBairros,
      isLoadingForm: isLoadingForm,
      handleSubmit: handleSubmit(onSubmit),
      errors,
      control,
      bairro: { search: searchBairro, list: bairroList, isMorador, handleCleanSearch: handleCleanSearchBairro },
    },
  }
}
