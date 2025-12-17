import { useNavigation } from "@react-navigation/native"
import { CriarVagaStepThreeSchema, CriarVagaStepTwoSchema } from "../schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { CriarVagaStepThreeSchemaType } from "../types"
import { useMutation, useQuery } from "@tanstack/react-query"
import { getFaixaSalarialUseCase } from "@/service/vagas/getFaixaSalarialUseCase"
import { EnumApiToInputSelectData } from "@/utils/format/enumApi"
import { queryKeys } from "@/lib/react-query"
import { createVagaUseCase } from "@/service/vagas/createVagaUseCase"
import { useInsertVagaFormStore } from "@/store/forms/insertVaga"
import { useToastify } from "@/hooks/useToastify/provider"
import { useEffect } from "react"
import { editVagaUseCase } from "@/service/vagas/editVagaUseCase"
import { id } from "date-fns/locale"
import useSessionStore from "@/store/session"

interface useCreateVacanciesStepOneViewModelProps {
  getFaixaSalarialUseCase: ReturnType<typeof getFaixaSalarialUseCase>
  createVagaUseCase: ReturnType<typeof createVagaUseCase>
  editVagaUseCase: ReturnType<typeof editVagaUseCase>
}

export function useCreateVacanciesStepThreeViewModel({
  getFaixaSalarialUseCase,
  createVagaUseCase,
  editVagaUseCase,
}: useCreateVacanciesStepOneViewModelProps) {
  const navigation = useNavigation()
  const { toast } = useToastify()
  const { formData, updateFormData } = useInsertVagaFormStore()
  const { isLoading, setIsLoading } = useSessionStore()

  const id = formData.id
  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CriarVagaStepThreeSchemaType>({
    resolver: zodResolver(CriarVagaStepThreeSchema),
    defaultValues: { endTime: formData.endTime, startTime: formData.startTime, remuneration: formData.remuneration },
  })

  const { data: faixaSalarialList, isFetching } = useQuery({
    queryKey: [queryKeys.vagaFaixaSalarialList],
    queryFn: async () => {
      const data = await getFaixaSalarialUseCase.exec()
      return EnumApiToInputSelectData(data)
    },
  })

  useEffect(() => {
    return () => {
      updateFormData({ endTime: "", startTime: "", remuneration: 0 })
    }
  }, [])

  useEffect(() => {
    if (!id) return
    navigation.setOptions({ title: "Editar Vaga" })
  }, [id])

  async function editarVaga(data: CriarVagaStepThreeSchemaType) {
    try {
      await editVagaUseCase.exec({
        competenciaList: formData.competence,
        enderecoId: formData.enderecoId,
        experienciaMin: formData.experience,
        faixaSalarialId: data.remuneration,
        funcao: formData.role,
        habilidadeList: formData.skills,
        horarioFinal: data.endTime,
        horarioInicio: data.startTime,
        nomeEmpresa: formData.company,
        setorMercado: formData.sector,
        key: formData.id!,
      })
      toast.success("Vaga editada com sucesso!")
    } catch (error: any) {
      toast.error(error.message)
    } finally {
    }
  }

  async function criarVaga(data: CriarVagaStepThreeSchemaType) {
    try {
      await createVagaUseCase.exec({
        competenciaList: formData.competence,
        enderecoId: formData.enderecoId,
        experienciaMin: formData.experience,
        faixaSalarialId: data.remuneration,
        funcao: formData.role,
        habilidadeList: formData.skills,
        horarioFinal: data.endTime,
        horarioInicio: data.startTime,
        nomeEmpresa: formData.company,
        setorMercado: formData.sector,
      })
      toast.success("Vaga criado com sucesso!")
    } catch (error: any) {
      toast.error(error.message)
    } finally {
    }
  }

  async function onSubmit(data: CriarVagaStepThreeSchemaType) {
    try {
      setIsLoading(true)
      if (formData.id) await editarVaga(data)
      else await criarVaga(data)
      navigation.navigate("Hire")

      useEffect(() => {
        return () => {
          updateFormData({
            sector: "",
            role: "",
            skills: [],
            competence: [],
            experience: 0,
            company: "",
            placeId: "",
            enderecoCompleto: "",
            enderecoId: 0,
            startTime: "",
            endTime: "",
            remuneration: 0,
          })
        }
      }, [])
    } catch {
    } finally {
      setIsLoading(false)
    }
    // return
    // try {
    //   // updateFormData({
    //   //   endTime: data.endTime,
    //   //   startTime: data.startTime,
    //   //   remuneration: data.remuneration,
    //   // })
    //   const response = await createVagaUseCase.exec({
    //     competenciaList: formData.competence,
    //     enderecoId: formData.enderecoId,
    //     experienciaMin: formData.experience,
    //     faixaSalarialId: data.remuneration,
    //     funcao: formData.role,
    //     habilidadeList: formData.skills,
    //     horarioFinal: data.endTime,
    //     horarioInicio: data.startTime,
    //     nomeEmpresa: formData.company,
    //     setorMercado: formData.sector,
    //   })
    //   console.log(response)
    //   toast.success("Vaga criado com sucesso!")
    //   console.log(JSON.stringify(navigation.getState()))
    //   navigation.navigate("Hire")
    // } catch (error: any) {
    //   toast.error(error.message)
    // } finally {
    // }
  }

  return {
    form: {
      handleSubmit: handleSubmit(onSubmit),
      errors,
      control,
      isLoading: isFetching,
      faixaSalarialList,
      isLoadingSubmit: isLoading,
    },
  }
}
