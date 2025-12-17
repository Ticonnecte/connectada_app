import { getAllComerciosTipoUseCase } from "@/service/comercio/comerciosTipo/getAllComerciosTipoUseCase"
import { getCategoriasComercioUseCase } from "@/service/comercio/comerciosTipo/GetCategoriasComercioUseCase"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { createProfileSchema } from "../create/schema"
import { useEffect, useMemo, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { queryClient, queryKeys } from "@/lib/react-query"
import { useInfinitePagination } from "@/hooks/useInfinitePagination"
import { searchAddressUseCase } from "@/service/endereco/searchAddressUseCase"
import { useRandomId } from "@/hooks/useRandomId"
import { useLocation } from "@/hooks/useLocation"
import { updateComercioUseCase } from "@/service/comercio/updateComercioUseCase"
import { useToastify } from "@/hooks/useToastify/provider"
import { useNavigation } from "@react-navigation/native"
import { selectPlaceByGPlaceIdUseCase } from "@/service/endereco/selectPlaceByGPlaceIdUseCase"
import { updateProfileSchema } from "./schema"
import { UpdateProfileForm } from "./types"
import { Comercio } from "@/service/comercio/comercioLoja/getOneComercioUseCase"
import { phoneApplyMask, timeApplyMask } from "@/utils/format/masks"

type Props = {
	getAllComerciosTipoUseCase: ReturnType<typeof getAllComerciosTipoUseCase>
	getCategoriasComercioUseCase: ReturnType<typeof getCategoriasComercioUseCase>
	searchAddressUseCase: ReturnType<typeof searchAddressUseCase>
	updateComercioUseCase: ReturnType<typeof updateComercioUseCase>
	selectPlaceByGPlaceIdUseCase: ReturnType<typeof selectPlaceByGPlaceIdUseCase>
	comercioId: string
	initialData?: Partial<Comercio> // dados atuais do comércio para edição
}

export function useCommerceProfileUpdateViewmodel({
	getAllComerciosTipoUseCase,
	getCategoriasComercioUseCase,
	searchAddressUseCase,
	updateComercioUseCase,
	selectPlaceByGPlaceIdUseCase,
	comercioId,
	initialData,
}: Props) {
	const [searchModalTipoComercio, setSearchModalTipoComercio] = useState("")
	const [searchAddressAutoCompleteInput, setSearchAddressAutoCompleteInput] = useState("")
	const [isSubmiting, setIsSubmiting] = useState(false)

	const { toast } = useToastify()
	const { navigate, goBack } = useNavigation()
	const { location } = useLocation()

	function onChangeInputSearchModalTipoComercio(value: string) {
		setSearchModalTipoComercio(value)
	}

	const form = useForm<UpdateProfileForm>({
		resolver: zodResolver(updateProfileSchema),
		defaultValues: {
			nome: initialData?.nome || "",
			tipoComercioId: initialData?.tipoComercioId ?? undefined,
			categorias: initialData?.categorias || [],
			descricao: initialData?.descricao || "",
			enderecoId: initialData?.placeId || "",
			// enderecoId: initialData?.enderecoId?.toString() || "",
			fotoCapa: undefined,
			numeroWhatsApp: phoneApplyMask(initialData?.numeroWhatsApp?.split("55")[1] || ""),
			abreAs: timeApplyMask(initialData?.abreAs || ""),
			fechaAs: timeApplyMask(initialData?.fechaAs || ""),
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

	// Ensure the initial tipoComercio (from initialData) is present in the list
	const tiposComercioList = (function () {
		if (initialData?.tipoComercioId && initialData?.tipoComercioNome) {
			const initialItem = { label: initialData.tipoComercioNome, value: initialData.tipoComercioId }
			// avoid duplicates if already loaded
			const exists = tiposComercioState.list.some((it: any) => String(it.value) === String(initialItem.value))
			return exists ? tiposComercioState.list : [initialItem, ...tiposComercioState.list]
		}
		return tiposComercioState.list
	})()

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

				// If initial data has a tipoComercioId (number), ensure the form field keeps the numeric id
				// InputSelectModal expects the form value to be the primitive value (number), not an object
				if (initialData?.tipoComercioId) {
					form.setValue("tipoComercioId", initialData.tipoComercioId as any)
				}

				// Debug: log the numeric initial id
				console.log("initialData.tipoComercioId:", initialData?.tipoComercioId)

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

	//Solução para não aparecer "Valor Indefinido" no endereço ao update
	const enderecoAtual =
		initialData?.enderecoId && initialData?.enderecoCompleto
			? [{ label: initialData.enderecoCompleto, value: initialData.placeId }]
			: []

	const enderecoDataList = [...enderecoAtual, ...searchAddressAutoCompleteList]

	function handleAddCategoria(item: { id: number; nome: string }) {
		const alreadyExists = selectedCategorias.some((categoria: any) => categoria.id === item.id)
		if (selectedCategorias.length >= 20 || alreadyExists) return
		form.setValue("categorias", [...selectedCategorias, item])
	}

	function handleRemoveCategoria(categoria: { id: number; nome: string }) {
		const currentCategorias = form.getValues("categorias")
		const updatedCategorias = currentCategorias.filter((item: any) => item.id !== categoria.id)
		form.setValue("categorias", updatedCategorias)
	}

	console.log("joga o placeId: ", initialData?.placeId)

	async function onSubmit(formData: any) {
		if (formData?.fotoCapa?.base64?.length <= 0) {
			toast.warn({
				title: "Alerta",
				message: "A foto de perfil do comércio é requerida",
			})
			return
		}

		const location = await selectPlaceByGPlaceIdUseCase.exec({
			placeId: formData.enderecoId,
			sessionToken: sessionToken,
		})

		const formattedData = {
			id: comercioId,
			nome: formData.nome,
			descricao: formData.descricao,
			abreAs: formData.abreAs,
			fechaAs: formData.fechaAs,
			numeroWhatsApp: `55${formData.numeroWhatsApp.replace(/\D/g, "")}`,
			isActive: true,
			enderecoId: location.id,
			tipoComercioId: formData.tipoComercioId,
			categorias: formData.categorias.map((categoria: any) => ({
				key: categoria.id,
			})),
			extensaoCapa: formData.fotoCapa?.mimeType?.split("/")?.[1],
			key: comercioId,
			fotoCapa: formData.fotoCapa?.base64,
		}

		console.log("data: ", formattedData)

		try {
			setIsSubmiting(true)
			await updateComercioUseCase.exec({ data: formattedData })
			toast.success("Comércio atualizado com sucesso!")
			queryClient.invalidateQueries({
				queryKey: [queryKeys.myCommerces],
			})
			queryClient.invalidateQueries({
				queryKey: [queryKeys.comercioTipoHome],
			})
			queryClient.invalidateQueries({
				queryKey: [queryKeys.comercioLojaHome, comercioId],
			})

			form.reset
			navigate("MyCommerces")
		} catch (error: any) {
			console.error("Erro ao atualizar comércio:", error)
			toast.error("Falha ao atualizar comércio, tente novamente.")
		} finally {
			setIsSubmiting(false)
		}
	}

	return {
		form,
		tiposComercio: {
			...tiposComercioState,
			// provide list that includes initial item so InputSelectModal can resolve the label
			list: tiposComercioList,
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
		enderecoDataList,
		searchInput: {
			set: setSearchAddressAutoCompleteInput,
			value: searchAddressAutoCompleteInput,
			isFetching: isFetchingSearch,
		},
	}
}
