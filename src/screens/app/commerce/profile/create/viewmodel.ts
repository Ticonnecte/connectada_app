import { getAllComerciosTipoUseCase } from "@/service/comercio/comerciosTipo/getAllComerciosTipoUseCase"
import { getCategoriasComercioUseCase } from "@/service/comercio/comerciosTipo/GetCategoriasComercioUseCase"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { createProfileSchema } from "./schema"
import { CreateProfileSchema } from "./types"
import { useEffect, useMemo, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { queryClient, queryKeys } from "@/lib/react-query"
import { useInfinitePagination } from "@/hooks/useInfinitePagination"
import { searchAddressUseCase } from "@/service/endereco/searchAddressUseCase"
import { useRandomId } from "@/hooks/useRandomId"
import { useLocation } from "@/hooks/useLocation"
import { createComercioUseCase } from "@/service/comercio/createComercioUseCase"
import { useToastify } from "@/hooks/useToastify/provider"
import { useNavigation } from "@react-navigation/native"
import { selectPlaceByGPlaceIdUseCase } from "@/service/endereco/selectPlaceByGPlaceIdUseCase"

type Props = {
	getAllComerciosTipoUseCase: ReturnType<typeof getAllComerciosTipoUseCase>
	getCategoriasComercioUseCase: ReturnType<typeof getCategoriasComercioUseCase>
	searchAddressUseCase: ReturnType<typeof searchAddressUseCase>
	createComercioUseCase: ReturnType<typeof createComercioUseCase>
	selectPlaceByGPlaceIdUseCase: ReturnType<typeof selectPlaceByGPlaceIdUseCase>
}

export function useComercioCreateProfileViewmodel({
	getAllComerciosTipoUseCase,
	getCategoriasComercioUseCase,
	searchAddressUseCase,
	createComercioUseCase,
	selectPlaceByGPlaceIdUseCase,
}: Props) {
	const [searchModalTipoComercio, setSearchModalTipoComercio] = useState("")
	const [searchAddressAutoCompleteInput, setSearchAddressAutoCompleteInput] = useState("")
	const [isSubmiting, setIsSubmiting] = useState(false)

	const { toast } = useToastify()
	const { navigate } = useNavigation()
	const { location } = useLocation()

	function onChangeInputSearchModalTipoComercio(value: string) {
		setSearchModalTipoComercio(value)
	}

	const form = useForm<CreateProfileSchema>({
		resolver: zodResolver(createProfileSchema),
		defaultValues: {
			nome: "",
			tipoComercioId: undefined,
			categorias: [],
			descricao: "",
			enderecoId: "",
			fotoCapa: undefined,
			numeroWhatsApp: "",
		},
	})

	const selectedCategorias = form.watch("categorias")
	const tipoComercioIdValue = form.watch("tipoComercioId")

	const tiposComercioState = useInfinitePagination({
		queryKey: [queryKeys.comercioTipoHome, searchModalTipoComercio],
		queryFn: async ({ page, limit }) => {
			const response = await getAllComerciosTipoUseCase.exec({ page: 1, pageSize: 1000 })

			const formattedList = response.data.map((item) => ({
				label: item.nome,
				value: item.id,
			}))
			return {
				data: formattedList,
				nextPage: page + 1,
				totalPages: Math.ceil(response.totalRows / limit),
				totalItems: response.totalRows,
			}
		},
	})

	const { data: categorias = [] } = useQuery({
		queryKey: [queryKeys.categorias, tipoComercioIdValue],
		queryFn: async () => {
			try {
				if (!tipoComercioIdValue) return []
				const list = await getCategoriasComercioUseCase.exec({ params: { tipoComercioKey: tipoComercioIdValue } })
				const formattedList = list.map((item) => ({
					label: item.text,
					value: item.value,
				}))

				return formattedList
			} catch (err) {
				console.error("Erro ao buscar categorias:", err)
				throw err
			}
		},
		placeholderData: [],
	})

	const categoriasFiltradas = useMemo(() => {
		if (!categorias.length) return []

		const filtered = categorias.filter((categoria) => {
			const alreadySelected = selectedCategorias.some(
				(selectedCategoria) => String(categoria.value) === String(selectedCategoria.id)
			)
			return !alreadySelected
		})

		return filtered
	}, [categorias, selectedCategorias])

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

	function handleAddCategoria(item: { id: number; nome: string }) {
		const alreadyExists = selectedCategorias.some((categoria) => categoria.id === item.id)
		if (selectedCategorias.length >= 20 || alreadyExists) return
		form.setValue("categorias", [...selectedCategorias, item])
	}

	function handleRemoveCategoria(categoria: { id: number; nome: string }) {
		const currentCategorias = form.getValues("categorias")
		const updatedCategorias = currentCategorias.filter((item) => item.id !== categoria.id)
		form.setValue("categorias", updatedCategorias)
	}

	async function onSubmit(formData: CreateProfileSchema) {
		if (formData?.fotoCapa?.base64?.length <= 0) {
			toast.warn({
				title: "Alerta",
				message: "A foto de perfil do comérico é requerida",
			})

			return
		}

		const location = await selectPlaceByGPlaceIdUseCase.exec({
			placeId: formData.enderecoId,
			sessionToken: sessionToken,
		})

		const formattedData = {
			nome: formData.nome,
			descricao: formData.descricao,
			abreAs: formData.abreAs,
			fechaAs: formData.fechaAs,
			numeroWhatsApp: `55${formData.numeroWhatsApp.replace(/\D/g, "")}`,
			isActive: true, // ou false, depende do seu fluxo
			enderecoId: location.id, // convertendo string para number
			tipoComercioId: formData.tipoComercioId,
			categorias: formData.categorias.map((categoria) => ({
				key: categoria.id,
			})),
			extensaoCapa: formData.fotoCapa?.mimeType?.split("/")?.[1],
			fotoCapa: formData.fotoCapa?.base64,
		}

		try {
			setIsSubmiting(true)

			await createComercioUseCase.exec({ data: formattedData })
			toast.success("Comércio criado com sucesso!")
			form.reset({
				fotoCapa: undefined,
				abreAs: "",
				fechaAs: "",
				categorias: [],
				descricao: "",
				nome: "",
				numeroWhatsApp: "",
				enderecoId: "",
				tipoComercioId: 0,
			})
			queryClient.invalidateQueries({
				queryKey: [queryKeys.myCommerces],
			})
			queryClient.invalidateQueries({
				queryKey: [queryKeys.comercioTipoHome],
			})
			navigate("MyCommerces")
		} catch (error: any) {
			console.error("Erro ao criar comércio:", error)
			toast.error("Falha ao criar comércio, tente novamente.")
		} finally {
			setIsSubmiting(false)
		}
	}

	return {
		form,
		tiposComercio: {
			...tiposComercioState,
			onChangeInputSearchModalTipoComercio,
			tipoComercioIdValue,
		},
		categorias: {
			selectedCategorias,
			list: categoriasFiltradas,
			handleRemoveCategoria,
			handleAddCategoria,
		},
		handleSubmit: form.handleSubmit(onSubmit),
		isSubmiting,
		searchAddressAutoCompleteList,
		searchInput: {
			set: setSearchAddressAutoCompleteInput,
			value: searchAddressAutoCompleteInput,
			isFetching: isFetchingSearch,
		},
	}
}
