import { z } from "zod"

export const loginFormschema = z.object({
  numeroDeCelular: z
    .string({ message: "O número de celular é obrigatório" })
    .regex(/^\(\d{2}\) \d{5}-\d{4}$/, "Digite um número de celular válido"),
  password: z
    .string({ message: "A senha é obrigatória" })
    .min(4, "A senha deve ter pelo menos 4 caracteres.")
    .max(36, "A senha não pode ter mais de 36 caracteres."),
})
