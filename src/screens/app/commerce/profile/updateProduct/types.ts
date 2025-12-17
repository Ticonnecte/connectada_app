import { z } from "zod"
import { updateProductSchema } from "./schema"
import { CommerceProfileUpdateProductViewModel } from "./viewmodel"

// export type UpdateProductForm = z.infer<typeof updateProductSchema>
export interface UpdateProductForm {
	nome: string
	descricao: string
	fotoCapa: {
		base64: string
		mimeType: string
	}
	valor: string
}

export type CommerceProfileUpdateProductViewProps = ReturnType<typeof CommerceProfileUpdateProductViewModel>
