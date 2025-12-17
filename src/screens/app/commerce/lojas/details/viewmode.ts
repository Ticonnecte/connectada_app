import { GoBack } from "@/components/goBack"
import { useInfinitePagination } from "@/hooks/useInfinitePagination"
import { queryKeys } from "@/lib/react-query"
import { getOneComercioUseCase } from "@/service/comercio/comercioLoja/getOneComercioUseCase"
import { getFilteredProductsUseCase } from "@/service/comercio/getFilteredProductsUseCase"
import { useNavigation } from "@react-navigation/native"
import { useQuery } from "@tanstack/react-query"
import { useLayoutEffect, useMemo } from "react"
import { Alert, Linking, Share } from "react-native"

interface CormecioLojaDetailsViewModelProps {
	getOneComercioUseCase: ReturnType<typeof getOneComercioUseCase>
	id: string
	getFilteredProductsUseCase: ReturnType<typeof getFilteredProductsUseCase>
	// name: string
}

export function CormecioLojaDetailsViewModel({
	id,
	getOneComercioUseCase,
	getFilteredProductsUseCase,
}: CormecioLojaDetailsViewModelProps) {
	const navigation = useNavigation()
	const {
		data: comercio,
		isFetching,
		error,
	} = useQuery({
		queryKey: [queryKeys.comercioLojaHome, id],
		queryFn: async () => {
			const response = await getOneComercioUseCase.exec({ id: id })

			return response
		},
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

	useLayoutEffect(() => {
		if (!comercio?.nome) return

		navigation.setOptions({
			title: comercio.nome,
		})
	}, [comercio])

	const openWhatsApp = async (phoneNumber?: string) => {
		if (!phoneNumber) {
			Alert.alert("Erro", "Número de telefone inválido.")
			return
		}

		const message = `olá vim pelo connectada, tenho interesse na sua loja *${comercio?.nome}*`

		const cleanNumber = phoneNumber.replace(/\D/g, "")
		const encodedMessage = encodeURIComponent(message)
		const url = `https://wa.me/${cleanNumber}?text=${encodedMessage}`

		// const supported = await Linking.canOpenURL(url)

		// if (supported) {
		// 	Linking.openURL(url)
		// } else {
		// 	Alert.alert("Erro", "Não foi possível abrir o WhatsApp.")
		// }

		try {
			await Linking.openURL(url)
		} catch (error) {
			Alert.alert("Erro", "Não foi possível abrir o WhatsApp.")
		}
	}

	const ShareText = useMemo(() => {
		if (!comercio) return ""
		return (
			`📍 *${comercio.nome}*\n` +
			`📝 ${comercio.descricao}\n\n` +
			`🕒 *Horário de funcionamento:* ${comercio.abreAs} às ${comercio.fechaAs}\n` +
			`📌 *Endereço:* ${comercio.enderecoCompleto}\n` +
			`📲 Entre em contato pelo WhatsApp: wa.me/${comercio.numeroWhatsApp.replace(/\D/g, "")}\n\n` +
			`#${comercio.nome.replace(/\s+/g, "")} #${comercio.tipoComercioNome.replace(/\s+/g, "")}`
		)
	}, [comercio])

	const onShare = async () => {
		try {
			const result = await Share.share({
				message: ShareText,
			})

			// Opcional: verifique se o usuário realmente compartilhou
			if (result.action === Share.sharedAction) {
				if (result.activityType) {
				} else {
				}
			} else if (result.action === Share.dismissedAction) {
				console.log("Cancelado")
			}
		} catch (error) {
			console.error("Erro ao compartilhar:", error)
		}
	}

	return {
		comercio: comercio,
		produtosState,
		isLoading: isFetching,
		openWhatsApp,
		onShare,
		error,
	}
}
