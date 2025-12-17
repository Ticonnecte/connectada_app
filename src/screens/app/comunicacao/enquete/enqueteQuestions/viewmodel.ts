import { useToastify } from "@/hooks/useToastify/provider"
import { queryClient, queryKeys } from "@/lib/react-query"
import { Enquete, getOneEnqueteUseCase } from "@/service/enquete/getOneEnqueteUseCase"
import { responderEnqueteUseCase } from "@/service/enquete/responderEnqueteUseCase"
import { Poppins_100Thin } from "@expo-google-fonts/poppins"
import { useNavigation } from "@react-navigation/native"
import { useEffect, useState } from "react"

interface useEnquetesQuestionsViewModelProps {
  id: number
  getOneEnqueteUseCase: ReturnType<typeof getOneEnqueteUseCase>
  responderEnqueteUseCase: ReturnType<typeof responderEnqueteUseCase>
}

export function useEnquetesQuestionsViewModel({
  id,
  getOneEnqueteUseCase,
  responderEnqueteUseCase,
}: useEnquetesQuestionsViewModelProps) {
  const { navigate, goBack } = useNavigation()

  const [loading, setLoading] = useState(false)
  const [isSubmiting, setIsSubmiting] = useState(false)
  const [selecionados, setSelecionados] = useState<number[]>([])

  const { toast } = useToastify()

  const [enquete, setEnquete] = useState<Enquete>()

  useEffect(() => {
    async function getEnqueteDetails() {
      setLoading(true)
      const response = await getOneEnqueteUseCase.exec({ id })

      setEnquete(response)
      setLoading(false)
    }

    getEnqueteDetails()
  }, [])

  async function handleSubmit() {
    const data = {
      enqueteId: id,
      opcoes: selecionados,
    }

    try {
      setIsSubmiting(true)
      await responderEnqueteUseCase.exec(data)
      toast.success("Enquete respondida com sucesso!")
      queryClient.invalidateQueries({ queryKey: [queryKeys.listEnquetesVigentes] })
      goBack()

      // Substitui a tela atual pela de Enquetes (não permite voltar)
    } catch (error) {
      toast.error("Falha ao submeter formulário.")
    } finally {
      setIsSubmiting(false)
    }
  }

  return {
    enquete,
    loading,
    isSubmiting,
    selecionados,
    setSelecionados,
    handleSubmit,
  }
}
