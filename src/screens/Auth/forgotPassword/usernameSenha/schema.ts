import { z } from "zod"

export const usernamePasswordSchema = z.object({
  numeroDeCelular: z
    .string({ message: "O número de celular é obrigatório" })
    .regex(/^\(\d{2}\) \d{5}-\d{4}$/, "Digite um número de celular válido"),
})
