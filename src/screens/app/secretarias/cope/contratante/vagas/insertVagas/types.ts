import { z } from "zod"
import { CriarVagaStepOneSchema, CriarVagaStepThreeSchema, CriarVagaStepTwoSchema } from "./schema"

export type CriarVagaStepOneSchemaType = z.infer<typeof CriarVagaStepOneSchema>

export type CriarVagaStepTwoSchemaType = z.infer<typeof CriarVagaStepTwoSchema>

export type CriarVagaStepThreeSchemaType = z.infer<typeof CriarVagaStepThreeSchema>
