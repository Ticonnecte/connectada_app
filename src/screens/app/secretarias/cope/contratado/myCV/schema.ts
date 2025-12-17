import { z } from "zod"

const isValidDate = (dateString: string): boolean => {
  const [day, month, year] = dateString.split("/").map(Number)
  const date = new Date(year, month - 1, day)

  // Verifica se a data foi criada corretamente
  return date.getDate() === day && date.getMonth() === month - 1 && date.getFullYear() === year
}

export const CvExperienceSchema = z
  .object({
    nomeEmpresa: z.string().min(1, "O nome da empresa é obrigatório"),
    funcao: z.string().min(1, "A função é obrigatória"),
    atividades: z.string().min(1, "As atividades são obrigatórias"),
    periodoInicio: z
      .string()
      .min(1, "Período inicial é obrigatório.")
      .regex(/^\d{2}\/\d{2}\/\d{4}$/, "Formato inválido")
      .refine(isValidDate, { message: "Data de início inválida." }),
    periodoFinal: z
      .string()
      .min(1, "Período final é obrigatório.")
      .regex(/^\d{2}\/\d{2}\/\d{4}$/, "Formato inválido")
      .refine(isValidDate, { message: "Data de término inválida." }),
  })
  .superRefine((data, ctx) => {
    const { periodoInicio, periodoFinal } = data

    if (periodoInicio && periodoFinal) {
      const startDate = new Date(periodoInicio.split("/").reverse().join("-"))
      const endDate = new Date(periodoFinal.split("/").reverse().join("-"))

      if (endDate < startDate) {
        ctx.addIssue({
          path: ["periodoFinal"],
          message: "A data de término não pode ser anterior à data de início",
          code: z.ZodIssueCode.custom,
        })
      }
    }
  })

export const MyCvSchema = z.object({
  funcao: z.string().min(1, "A função é obrigatória"),
  tornarPublico: z.boolean(),
  competencia: z.array(z.string()).min(1, "Informe ao menos uma competência."),
  habilidades: z.array(z.string()).min(1, "Informe ao menos uma habilidade."),
  setoresDesejados: z.string().min(1, "Setores desejados são obrigatórios"),
  experiencia: z.array(CvExperienceSchema).optional(),
})
