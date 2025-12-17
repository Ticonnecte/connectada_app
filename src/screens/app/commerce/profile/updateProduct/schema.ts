import { z } from "zod"

export const updateProductSchema = z.object({
	nome: z.string().min(2, "Nome do produto é obrigatório").max(100, "Máximo 100 caracteres"),
	descricao: z.string().min(5, "Descrição é obrigatória").max(500, "Máximo 500 caracteres"),
	fotoCapa: z.object({ base64: z.string(), mimeType: z.string() }).optional(),
	valor: z
		.string()
		.min(1, "Valor é obrigatório")
		.transform((val) => {
			const numeric = Number(val.replace(/\D/g, "")) / 100
			return numeric
		})
		.refine((val) => !isNaN(val), {
			message: "Valor inválido",
		})
		.refine((val) => val >= 0, {
			message: "Valor deve ser maior ou igual a zero",
		}),
})
