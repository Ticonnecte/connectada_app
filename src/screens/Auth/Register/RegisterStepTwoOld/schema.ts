import { z } from "zod"

export const registerStepTwoSchema = z
  .object({
    senha: z.string().min(6, "A senha deve ter pelo menos 6 caracteres."),
    confirmacaoSenha: z.string().min(6, "A confirmação de senha deve ter pelo menos 6 caracteres."),
  })
  .refine((data) => data.senha === data.confirmacaoSenha, {
    message: "As senhas não coincidem.",
    path: ["confirmacaoSenha"],
  })
