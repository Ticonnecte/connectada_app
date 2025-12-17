import { z } from "zod"

export const loginFormschema = z.object({
  email: z.string().email("Digite um e-mail válido"),
  password: z
    .string()
    .min(4, "A senha deve ter pelo menos 4 caracteres.")
    .max(36, "A senha não pode ter mais de 36 caracteres."),
})
