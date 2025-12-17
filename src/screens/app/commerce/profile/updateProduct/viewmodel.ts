import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"

import { useToastify } from "@/hooks/useToastify/provider"

import { useNavigation } from "@react-navigation/native"
import { Produto } from "@/service/comercio/getFilteredProductsUseCase"

import { updateProductUseCase } from "@/service/comercio/produto/updateProductUseCase"
import { currencyApplyMask } from "@/utils/format/masks"

import { updateProductSchema } from "./schema"
import { UpdateProductForm } from "./types"

interface Props {
	updateProductUseCase: ReturnType<typeof updateProductUseCase>
	produto: Produto
}

export function CommerceProfileUpdateProductViewModel({ updateProductUseCase, produto }: Props) {
	const { toast } = useToastify()
	const { navigate } = useNavigation()
	const [isSubmitting, setIsSubmitting] = useState(false)
	const form = useForm<UpdateProductForm>({
		resolver: zodResolver(updateProductSchema),
		defaultValues: {
			nome: produto.nome,
			descricao: produto.descricao,
			fotoCapa: undefined,
			valor: currencyApplyMask(String(produto.valor * 100)),
		},
	})

	async function onSubmit(data: UpdateProductForm) {
		setIsSubmitting(true)
		try {
			if (data?.fotoCapa?.base64?.length <= 0) {
				toast.warn({
					title: "Alerta",
					message: "A foto de perfil do comércio é requerida",
				})
				return
			}

			const formattedData = {
				nome: data.nome,
				descricao: data.descricao,
				valor: data.valor,
				extensaoCapa: data.fotoCapa?.mimeType?.split("/")?.[1],
				fotoCapa: data.fotoCapa?.base64,
				id: produto.id,
				key: produto.id,
				comercioId: produto.comercioId,
			}

			console.log(formattedData)

			await updateProductUseCase.exec({ data: formattedData })

			toast.success("Produto atualizado com sucesso!")
			navigate("MyCommerces")
		} catch (error) {
			toast.error("Erro ao atualizar produto. Tente novamente.")
		} finally {
			setIsSubmitting(false)
		}
	}

	return {
		form,
		handleSubmit: form.handleSubmit(onSubmit),
		isSubmitting,
	}
}
