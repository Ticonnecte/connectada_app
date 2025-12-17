import { z } from "zod"

export const CreateDialogueSchema = z.object({
  assunto: z.number().min(1, "Assunto é obrigatório."),
  secretaria: z.string().min(1, "Secretaria é obrigatória."),
  localPlaceId: z.string().min(1, "Local é obrigatório."),
  titulo: z.string().min(1, "Título é obrigatório."),
  descricao: z.string().min(1, "Descrição é obrigatória."),
  foto: z.object({ base64: z.string(), mimeType: z.string() }).optional(),
})
