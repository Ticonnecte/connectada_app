import { useNavigation } from "@react-navigation/native"
import { CriarVagaStepTwoSchema } from "../schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { FormProvider, useForm } from "react-hook-form"
import { CriarVagaStepTwoSchemaType } from "../types"
import { searchAddressUseCase } from "@/service/endereco/searchAddressUseCase"
import { selectPlaceByGPlaceIdUseCase } from "@/service/endereco/selectPlaceByGPlaceIdUseCase"
import { useRandomId } from "@/hooks/useRandomId"
import { queryKeys } from "@/lib/react-query"
import { useQuery } from "@tanstack/react-query"
import { useEffect, useMemo, useState } from "react"
import { useLocation } from "@/hooks/useLocation"
import { useInsertVagaFormStore } from "@/store/forms/insertVaga"
import { useToastify } from "@/hooks/useToastify/provider"
import useSessionStore from "@/store/session"
import { getVaga, getOneVagaUseCase } from "@/service/vagas/getOneVagaUseCase"

interface useCreateVacanciesStepTwoViewModelProps {
  searchAddressUseCase: ReturnType<typeof searchAddressUseCase>
  selectPlaceByGPlaceIdUseCase: ReturnType<typeof selectPlaceByGPlaceIdUseCase>
}

export function useCreateVacanciesStepTwoViewModel({
  searchAddressUseCase,
  selectPlaceByGPlaceIdUseCase,
}: useCreateVacanciesStepTwoViewModelProps) {
  const { setIsLoading, isLoading } = useSessionStore()
  const { navigate, setOptions } = useNavigation()
  const { location } = useLocation()
  const { formData, updateFormData } = useInsertVagaFormStore()
  const { toast } = useToastify()
  const id = formData.id

  const {
    control,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<CriarVagaStepTwoSchemaType>({
    resolver: zodResolver(CriarVagaStepTwoSchema),
    defaultValues: {
      experience: formData.experience,
      local: formData.placeId,
      isExperienced: formData.experience ? true : false,
    },
  })

  const [searchAddressAutoCompleteInput, setSearchAddressAutoCompleteInput] = useState("")

  const { searchSessionToken: sessionToken } = useRandomId()

  const { data: searchAddressAutoCompleteList = [], isFetching: isFetchingSearch } = useQuery({
    queryKey: [queryKeys.searchAddressAutoCompleteList, searchAddressAutoCompleteInput],
    queryFn: async () => {
      const response = await searchAddressUseCase.exec({
        input: searchAddressAutoCompleteInput,
        sessionToken: sessionToken,
        locationBias: {
          center: location,
          radius: 500,
        },
      })
      return response.predictions.map((item) => ({ label: item.fullAddress, value: item.googleMapsPlaceId }))
    },
    placeholderData: [],
    enabled: !!searchAddressAutoCompleteInput,
  })

  const searchAddressList = useMemo(() => {
    if (id)
      return [
        ...searchAddressAutoCompleteList,
        { label: formData.enderecoCompleto, value: formData.enderecoId.toString() },
      ]

    return searchAddressAutoCompleteList
  }, [id, searchAddressAutoCompleteList])

  useEffect(() => {
    console.log(searchAddressList)
  }, [searchAddressList])

  useEffect(() => {
    if (!id) return
    setOptions({ title: "Editar Vaga" })
  }, [id])

  // useEffect(() => {
  //   return () => {
  //     updateFormData({ experience: 0, enderecoId: 0, placeId: "" })
  //   }
  // }, [])

  async function onSubmit(data: CriarVagaStepTwoSchemaType) {
    try {
      setIsLoading(true)

      const addressExistInDB = searchAddressList.find(
        (address) => address.value.toString() == formData.enderecoId.toString()
      )

      let addressId = 0
      let googleMapsPlaceId = ""

      if (addressExistInDB) {
        addressId = formData.enderecoId!
      } else {
        const location = await selectPlaceByGPlaceIdUseCase.exec({
          placeId: data.local,
          sessionToken: sessionToken,
        })
        googleMapsPlaceId = location.googleMapsPlaceId
        addressId = location.id
      }

      if (!data.isExperienced) data.experience = undefined
      updateFormData({ experience: data.experience, enderecoId: addressId, placeId: googleMapsPlaceId })

      navigate("CreateVacanciesStepThree")
    } catch (error: any) {
      toast.error("Aconteceu um erro, por favor tente novamente mais tarde.")
    } finally {
      setIsLoading(false)
    }
  }

  const isExperienced = watch("isExperienced")
  return {
    form: {
      handleSubmit: handleSubmit(onSubmit),
      errors,
      control,
      isLoading,
      values: { isExperienced },
      searchAddressAutoCompleteList: searchAddressList,
      searchInput: {
        set: setSearchAddressAutoCompleteInput,
        value: searchAddressAutoCompleteInput,
        isFetching: isFetchingSearch,
      },
    },
  }
}
