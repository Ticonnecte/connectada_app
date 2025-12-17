import { z } from "zod"
import { usernamePasswordSchema } from "./schema"

export type usernamePasswordSchemaType = z.infer<typeof usernamePasswordSchema>
