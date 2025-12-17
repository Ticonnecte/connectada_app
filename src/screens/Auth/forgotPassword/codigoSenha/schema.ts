import { z } from "zod"

export const forgotPasswordSchema = z.object({
  codigo: z.string().length(6, "Código deve conter exatamente 6 dígitos numéricos!"),
})
