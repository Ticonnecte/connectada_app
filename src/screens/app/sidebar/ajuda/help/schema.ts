import { z } from "zod"

export const EmailHelpSchema = z.object({
  assunto: z.string().min(1, "O assunto deve ser preenchido"),
  mensagem: z.string().min(1, "O corpo da mensagem deve ser preenchido"),
})

export type EmailHelpType = z.infer<typeof EmailHelpSchema>
