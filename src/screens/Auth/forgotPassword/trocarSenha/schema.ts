import { z } from "zod"

export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(6, "A senha deve ter pelo menos 6 caracteres.")
      .regex(/[0-9]/, "A senha deve conter pelo menos um número.")
      .regex(/[\W_]/, "A senha deve conter pelo menos um caractere especial.")
      .regex(/[a-z]/, "A senha deve conter pelo menos uma letra minúscula.")
      .regex(/[A-Z]/, "A senha deve conter pelo menos uma letra maiúscula."),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não coincidem.",
    path: ["confirmPassword"],
  })
