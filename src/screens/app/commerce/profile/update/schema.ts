import { validateTimeText } from "@/utils/validators/time"
import { z } from "zod"

export const updateProfileSchema = z.object({
  nome: z.string().min(2, "Nome do empreendimento é obrigatório").max(100, "Máximo 100 caracteres"),
  fotoCapa: z.object({ base64: z.string(), mimeType: z.string() }).optional(),
  tipoComercioId: z.number().min(1, "Selecione uma atividade"),
  categorias: z
    .array(
      z.object({
        id: z.number().min(1, "ID da categoria é obrigatório"),
        nome: z.string().min(1, "Nome da categoria é obrigatório"),
      })
    )
    .min(1, "Selecione pelo menos uma categoria"),
  abreAs: z.string().min(1, "Horário inicial é obrigatório.").refine(validateTimeText, "Horário inválido."),
  fechaAs: z.string().min(1, "Horário final é obrigatório.").refine(validateTimeText, "Horário inválido."),
  numeroWhatsApp: z.string().min(8, "WhatsApp é obrigatório"),
  enderecoId: z.string().min(1, "Endereço é obrigatório").max(200, "Máximo 200 caracteres"),
  descricao: z.string().min(5, "Descrição é obrigatória").max(500, "Máximo 500 caracteres"),
})
