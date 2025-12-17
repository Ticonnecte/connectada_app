import { z } from "zod"

export const registerStepThreeSchema = z.object({
  codigo: z.string().length(6, "Código deve conter exatamente 6 dígitos numéricos!"),
})
