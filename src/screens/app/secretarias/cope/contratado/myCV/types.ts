import { z } from "zod"
import { CvExperienceSchema, MyCvSchema } from "./schema"

export type MyCvSchemaType = z.infer<typeof MyCvSchema>
export type CvExperienceSchemaType = z.infer<typeof CvExperienceSchema>
