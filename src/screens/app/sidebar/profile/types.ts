import { z } from "zod"
import { ProfileSchema } from "./schema"

export type ProfileSchemaType = z.infer<typeof ProfileSchema>
