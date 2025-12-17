import { z } from "zod"
import { resetPasswordSchema } from "./schema"

export type resetPasswordSchemaType = z.infer<typeof resetPasswordSchema>
