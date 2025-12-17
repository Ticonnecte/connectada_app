import { z } from "zod"
import { confirmIdentitySchema } from "./schema"

export type ConfirmIdentitySchemaType = z.infer<typeof confirmIdentitySchema>
