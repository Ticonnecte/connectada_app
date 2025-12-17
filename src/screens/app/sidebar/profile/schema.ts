import { rgRegex } from "@/utils/format/masks"
import { z } from "zod"

export const ProfileSchema = z.object({
  nome: z.string().min(2, "Nome é obrigatório"),
  sobrenome: z.string().min(2, "Nome é obrigatório"),

  cpf: z.string().regex(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/, "CPF inválido."),
  rg: z
    .string()

    .refine((val) => /^\d{7,9}$/.test(val.replace(/\D/g, "")), {
      message: "RG inválido",
    }),
  orgaoExpedidor: z.string({ message: " O Órgão Expedidor é obrigatório" }),
})
