import { useNavigation, NavigationProp } from "@react-navigation/native"
import { useMutation, useQuery } from "@tanstack/react-query"
import { useLayoutEffect, useMemo } from "react"
import { Alert, Linking, Share } from "react-native"
import { queryClient, queryKeys } from "@/lib/react-query"
import { CommerceProfileDetailsViewModelProps } from "./types"
import { useBottomSheetContext } from "@/contexts/modal/BottomSheetContext"
import { useToastify } from "@/hooks/useToastify/provider"
import { Comercio } from "@/service/comercio/comercioLoja/getOneComercioUseCase"
import { useInfinitePagination } from "@/hooks/useInfinitePagination"
import { Produto } from "@/service/comercio/getFilteredProductsUseCase"
import { GoBack } from "@/components/goBack"

// Mock data in case API returns no data or for development
const mockCommerce: Comercio = {
	id: "",
	nome: "Mock Comércio",
	descricao: "Este é um comércio de exemplo para desenvolvedor.",
	abreAs: "08:00:00",
	fechaAs: "18:00:00",
	numeroWhatsApp: "5511999999999",
	enderecoCompleto: "Av. Exemplo, 123, Bairro, Cidade - Estado",
	fotoCapa: "https://via.placeholder.com/400x300.png?text=Mock+Image",
	tipoComercioNome: "Loja de Teste",
	categorias: [],
	extensaoCapa: "",
	enderecoId: 0,
	isActive: false,
	isNew: false,
	key: "",
	ordemHome: 0,
	tipoComercioId: 0,
}

export function CommerceProfileDetailsViewModel({
	id,
	getOneComercioUseCase,
	deleteMyCommercesUseCase,
	getFilteredProductsUseCase,
	deleteProductUseCase,
}: CommerceProfileDetailsViewModelProps) {
	const navigation = useNavigation()

	const { toast } = useToastify()
	const { openModal, closeModal } = useBottomSheetContext()

	const { data, isFetching, error } = useQuery({
		queryKey: [queryKeys.comercioLojaHome, id],
		queryFn: () => getOneComercioUseCase.exec({ id }),
		retry: 1,
		staleTime: 1000 * 60 * 5,
	})

	//GetFiltered dos Produtos
	const produtosState = useInfinitePagination({
		queryKey: [queryKeys.getFilteredProducts],
		queryFn: async ({ page, limit }) => {
			const response = await getFilteredProductsUseCase.exec({
				pageSize: limit,
				page: page,
				comercioId: id,
			})

			return {
				data: response.data,
				nextPage: page + 1,
				totalPages: Math.ceil(response.totalRows / limit),
				totalItems: response.totalRows,
			}
		},
	})

	console.log("produtos:", produtosState.list)

	const deleteMyCommerceMutation = useMutation({
		mutationFn: async ({ id }: { id: string }) => {
			await deleteMyCommercesUseCase.exec({ id })
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [queryKeys.myCommerces] })
			toast.success("Comércio deletado com sucesso!")
			closeModal()
			navigation.navigate("MyCommerces")
		},
		onError: (error: any) => {
			toast.error(error?.message || "Erro ao deletar comércio")
		},
	})

	const deleteProductMutation = useMutation({
		mutationFn: async ({ id }: { id: string }) => {
			await deleteProductUseCase.exec({ id })
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [queryKeys.myProducts] })
			toast.success("Produto deletado com sucesso!")
			closeModal()
			navigation.navigate("MyCommerces")
		},
		onError: (error: any) => {
			toast.error(error?.message || "Erro ao deletar produto")
		},
	})

	const comercio = data || mockCommerce

	useLayoutEffect(() => {
		if (comercio.nome) navigation.setOptions({ title: comercio.nome })
	}, [comercio, navigation])

	const openWhatsApp = async (phoneNumber?: string) => {
		if (!phoneNumber) {
			Alert.alert("Erro", "Número de telefone inválido.")
			return
		}
		const message = `Olá, vim pelo Connectada, tenho interesse na loja *${comercio.nome}*`
		const clean = phoneNumber.replace(/\D/g, "")
		const url = `https://wa.me/${clean}?text=${encodeURIComponent(message)}`
		try {
			await Linking.openURL(url)
		} catch {
			Alert.alert("Erro", "Não foi possível abrir o WhatsApp.")
		}
	}

	const shareMessage = useMemo(() => {
		const clean = comercio.numeroWhatsApp.replace(/\D/g, "")
		return (
			`📍 *${comercio.nome}*\n` +
			`📝 ${comercio.descricao}\n\n` +
			`🕒 Horário: ${comercio.abreAs} às ${comercio.fechaAs}\n` +
			`📌 Endereço: ${comercio.enderecoCompleto}\n` +
			`📲 WhatsApp: wa.me/${clean}`
		)
	}, [comercio])

	const onShare = async () => {
		try {
			await Share.share({ message: shareMessage })
		} catch (err) {
			console.error(err)
		}
	}

	const onAddProduct = () => {
		navigation.navigate("CommerceProfileRegisterProduct", { id: comercio.id })
	}
	// Nav to edit commerce screenr
	const onEditCommerce = () => {
		navigation.navigate("CommerceProfileUpdate", { id: comercio.id, comercio: comercio })
	}

	// Delete commerce (mock implementation)
	const handlePressDelete = () => {
		openModal("confirmAction", {
			loading: deleteMyCommerceMutation.isPending,
			title: "Deseja excluir este comércio?",
			action: () => deleteMyCommerceMutation.mutate({ id }),
		})
	}

	const handleProductDelete = (id: string) => {
		openModal("confirmAction", {
			loading: deleteProductMutation.isPending,
			title: "Deseja excluir este produto?",
			action: () => deleteProductMutation.mutate({ id }),
		})
	}

	const handleProductEdit = (id: string, item: Produto) => {
		navigation.navigate("CommerceProfileUpdateProduct", {
			id: id,
			produto: item,
		})
	}

	return {
		comercio,
		isLoading: isFetching,
		openWhatsApp,
		onShare,
		onAddProduct,
		onEditCommerce,
		handlePressDelete,
		error,
		produtosState,
		handleProductDelete,
		handleProductEdit,
	}
}
