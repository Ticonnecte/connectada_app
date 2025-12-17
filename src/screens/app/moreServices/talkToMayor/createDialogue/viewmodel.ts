import { useNavigation } from "@react-navigation/native"
import { CreateDialogueSchema } from "./schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { CreateDialogueSchemaType } from "./types"
import { dialogueTypes } from "@/config/constants"
import { listAllSecretariasUseCase } from "@/service/secretaria/listAllSecretariasUseCase"
import { queryKeys } from "@/lib/react-query"
import { Banners } from "@/service/Banner"
import { useQuery } from "@tanstack/react-query"
import { EnumApiToInputSelectData } from "@/utils/format/enumApi"
import { searchAddressUseCase } from "@/service/endereco/searchAddressUseCase"
import { useEffect, useState } from "react"
import { useLocation } from "@/hooks/useLocation"
import { useRandomId } from "@/hooks/useRandomId"
import { selectPlaceByGPlaceIdUseCase } from "@/service/endereco/selectPlaceByGPlaceIdUseCase"
import { useToastify } from "@/hooks/useToastify/provider"
import { createDialogueUseCase } from "@/service/dialogo/createDialogueUseCase"
import { getAllPreConfigUseCase } from "@/service/dialogo/getAllPreConfigUseCase"
import { getOnePreConfigUseCase, PreConfig } from "@/service/dialogo/getOnePreConfigUseCase"

interface useCreateDialogueViewModelProps {
	listAllSecretariasUseCase: ReturnType<typeof listAllSecretariasUseCase>
	searchAddressUseCase: ReturnType<typeof searchAddressUseCase>
	selectPlaceByGPlaceIdUseCase: ReturnType<typeof selectPlaceByGPlaceIdUseCase>
	createDialogueUseCase: ReturnType<typeof createDialogueUseCase>
	getOnePreConfigUseCase: ReturnType<typeof getOnePreConfigUseCase>
	id: number
}

export function useCreateDialogueViewModel({
	listAllSecretariasUseCase,
	searchAddressUseCase,
	selectPlaceByGPlaceIdUseCase,
	createDialogueUseCase,
	id,
	getOnePreConfigUseCase,
}: useCreateDialogueViewModelProps) {
	const { toast } = useToastify()
	const { location } = useLocation()
	const navigation = useNavigation()

	const {
		data: secretariaList = [],
		isFetching,
		error,
	} = useQuery({
		queryKey: [queryKeys.listBanners],
		queryFn: async () => {
			const response = await listAllSecretariasUseCase.exec()
			return EnumApiToInputSelectData(response)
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

	const {
		control,
		handleSubmit,
		setValue,
		formState: { errors },
	} = useForm<CreateDialogueSchemaType>({
		resolver: zodResolver(CreateDialogueSchema),
		defaultValues: { assunto: 0, descricao: "", localPlaceId: "", titulo: "", secretaria: "", foto: undefined },
	})

	const [isLoadingFormSubmit, setIsLoadingFormSubmit] = useState(false)
	async function onSubmit(data: CreateDialogueSchemaType) {
		try {
			setIsLoadingFormSubmit(true)
			if (data.foto) data.foto.mimeType = data.foto.mimeType.replace("image/", "")

			const location = await selectPlaceByGPlaceIdUseCase.exec({
				placeId: data.localPlaceId,
				sessionToken: sessionToken,
			})

			const formattedData = {
				titulo: data.titulo,
				assuntoDialogoEnum: data.assunto,
				descricao: data.descricao,
				enderecoId: location.id,
				secretariaId: data.secretaria,
				base64Img: data.foto?.base64,
				extensaoImg: data.foto?.mimeType,
			}

			console.log("CreateDialogFormData ==> ", JSON.stringify(formattedData, null, 2))
			// return;

			await createDialogueUseCase.exec(formattedData)

			// console.log("dialogo sendo criado com data:", data)
			toast.success("Diálogo criado com sucesso.")
			navigation.goBack()
		} catch (error: any) {
			toast.error(error.message)
		} finally {
			setIsLoadingFormSubmit(false)
		}
	}

	const {
		data: preconfig,
		isFetching: preconfigIsFetching,
		error: preconfigError,
	} = useQuery<PreConfig>({
		queryKey: [queryKeys.getOnePreConfig, id],
		queryFn: async () => {
			try {
				return await getOnePreConfigUseCase.exec(id)
			} catch (err) {
				console.error("Erro ao buscar dados da vaga:", err)
				throw err
			}
		},
		enabled: !!id, // Garantir que só vai buscar se vagaId estiver definido
	})

	// console.log("Preconfig selecionada: ", preconfig)

	useEffect(() => {
		if (preconfig) {
			setValue("titulo", preconfig.tituloPadrao)
			setValue("assunto", preconfig.assuntoDialogoEnum)
			setValue("secretaria", preconfig.secretariaId)
		}
	}, [preconfig])

	return {
		form: {
			handleSubmit: handleSubmit(onSubmit),
			errors,
			isLoading: isLoadingFormSubmit,
			control,
			dialogueTypes,
			secretariaList,
			searchAddressAutoCompleteList,
			dialogue: preconfig,
			// dialogue: dialogueEscolhido,
			preconfigIsFetching,
			searchInput: {
				set: setSearchAddressAutoCompleteInput,
				value: searchAddressAutoCompleteInput,
				isFetching: isFetchingSearch,
			},
		},
	}
}
