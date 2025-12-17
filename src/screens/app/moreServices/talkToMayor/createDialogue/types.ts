import { z } from "zod"
import { CreateDialogueSchema } from "./schema"

export type CreateDialogueSchemaType = z.infer<typeof CreateDialogueSchema>
