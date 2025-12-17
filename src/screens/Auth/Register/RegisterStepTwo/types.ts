import { z } from "zod"
import { registerStepThreeSchema } from "./schema"

export type registerStepThreeSchemaType = z.infer<typeof registerStepThreeSchema>
