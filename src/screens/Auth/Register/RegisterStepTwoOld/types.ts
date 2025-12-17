import { z } from "zod"
import { registerStepTwoSchema } from "./schema"

export type registerStepTwoSchemaType = z.infer<typeof registerStepTwoSchema>
