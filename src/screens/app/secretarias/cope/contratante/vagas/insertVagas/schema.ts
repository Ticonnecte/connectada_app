import { validateTimeText } from "@/utils/validators/time"
import { z } from "zod"

export const CriarVagaStepOneSchema = z.object({
  company: z.string().min(1, "Nome é obrigatório."),
  sector: z.string().min(1, "Setor é obrigatório."),
  role: z.string().min(1, "Função é obrigatória."),
  competence: z.array(z.string()).min(1, "Informe ao menos uma competência."),
  skills: z.array(z.string()).min(1, "Informe ao menos uma habilidade."),

  // skills: z.string().optional(),
  // competence: z.string().optional(),
})

export const CriarVagaStepTwoSchema = z.object({
  isExperienced: z.boolean(),
  experience: z.coerce.number().optional(),
  local: z.string().min(1, "Local é obrigatório."),
})

export const CriarVagaStepThreeSchema = z.object({
  startTime: z.string().min(1, "Horário inicial é obrigatório.").refine(validateTimeText, "Horário inválido."),
  endTime: z.string().min(1, "Horário final é obrigatório.").refine(validateTimeText, "Horário inválido."),
  remuneration: z.number(),
  // remuneration: z.string().min(1, "Faixa salarial é obrigatória."),
})
