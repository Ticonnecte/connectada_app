import { z } from "zod"
import { registerStepOneSchema } from "./schema"

export type registerStepOneSchemaType = z.infer<typeof registerStepOneSchema>
