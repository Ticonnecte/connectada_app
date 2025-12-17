import { z } from "zod"

export const AccountSchema = z.object({
  username: z.string({ message: "O nome completo é obrigatório." }).min(3, "O nome deve ter pelo menos 3 caracteres."),
  email: z.string().email("Email inválido"),
  //   password: z
  //     .string()
  //     .min(6, "A senha deve ter pelo menos 6 caracteres.")
  //     .regex(/[0-9]/, "A senha deve conter pelo menos um número.")
  //     .regex(/[\W_]/, "A senha deve conter pelo menos um caractere especial.")
  //     .regex(/[a-z]/, "A senha deve conter pelo menos uma letra minúscula.")
  //     .regex(/[A-Z]/, "A senha deve conter pelo menos uma letra maiúscula."),
  //
})
