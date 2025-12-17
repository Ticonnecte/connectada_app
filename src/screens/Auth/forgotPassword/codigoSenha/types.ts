import { z } from "zod"
import { forgotPasswordSchema } from "./schema"

export type forgotPasswordSchemaType = z.infer<typeof forgotPasswordSchema>
