import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"

import { registerProductSchema } from "./schema"
import { RegisterProductForm } from "./types"
import { useToastify } from "@/hooks/useToastify/provider"
import { registerProductUseCase } from "@/service/comercio/produto/registerProductUseCase"
import { GoBack } from "@/components/goBack"
import { useNavigation } from "@react-navigation/native"

interface Props {
	registerProductUseCase: ReturnType<typeof registerProductUseCase>
	comercioId: string
}

export function CommerceProfileRegisterProductViewModel({ registerProductUseCase, comercioId }: Props) {
	const { toast } = useToastify()
	const { navigate } = useNavigation()
	const [isSubmitting, setIsSubmitting] = useState(false)
	const form = useForm<RegisterProductForm>({
		resolver: zodResolver(registerProductSchema),
		defaultValues: {
			nome: "",
			descricao: "",
			fotoCapa: {},
			valor: 0,
		},
	})

	async function onSubmit(data: RegisterProductForm) {
		setIsSubmitting(true)
		try {
			if (data?.fotoCapa?.base64?.length <= 0) {
				toast.warn({
					title: "Alerta",
					message: "A foto de perfil do comérico é requerida",
				})

				return
			}

			const formattedData = {
				nome: data.nome,
				descricao: data.descricao,
				valor: data.valor,
				extensaoCapa: data.fotoCapa?.mimeType?.split("/")?.[1],
				fotoCapa: data.fotoCapa?.base64,
				comercioId: comercioId,
			}

			console.log("data: ", formattedData)

			await registerProductUseCase.exec({ data: formattedData })

			toast.success("Produto cadastrado com sucesso!")
			navigate("MyCommerces")

			form.reset()
		} catch (error) {
			toast.error("Erro ao cadastrar produto. Tente novamente.")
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
