import { z } from "zod"

export const registerStepOneSchema = z
  .object({
    primeiroNome: z
      .string({ message: "O primeiro nome é obrigatório." })
      .min(2, "O primeiro nome deve ter pelo menos 2 caracteres."),
    sobrenome: z
      .string({ message: "O sobrenome é obrigatório." })
      .min(2, "O sobrenome deve ter pelo menos 2 caracteres."),
    email: z
      .string({ message: "O e-mail é obrigatório." })
      .min(5, "O e-mail deve ter pelo menos 5 caracteres.")
      .email("O e-mail deve ser válido."),
    telefone: z
      .string({ message: "O número de celular é obrigatório" })
      .regex(/^\(\d{2}\) \d{5}-\d{4}$/, "Digite um número de celular válido"),
    naoMorador: z.boolean(),
    password: z
      .string()
      .min(6, "A senha deve ter pelo menos 6 caracteres.")
      .regex(/[0-9]/, "A senha deve conter pelo menos um número.")
      .regex(/[\W_]/, "A senha deve conter pelo menos um caractere especial.")
      .regex(/[a-z]/, "A senha deve conter pelo menos uma letra minúscula.")
      .regex(/[A-Z]/, "A senha deve conter pelo menos uma letra maiúscula."),
    confirmPassword: z.string(),
    bairro: z.number(),
  })
  .superRefine(({ password, confirmPassword, naoMorador, bairro }, ctx) => {
    if (password !== confirmPassword) {
      ctx.addIssue({
        path: ["confirmPassword"],
        message: "As senhas devem ser iguais.",
        code: "custom",
      })
    }

    if (!naoMorador && (!bairro || bairro < 1)) {
      ctx.addIssue({
        path: ["bairro"],
        message: "Selecione um bairro se for morador.",
        code: "custom",
      })
    }
  })
