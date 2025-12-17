import { NotificationSchema } from "./schema"

import { z } from "zod"

export type NotificationSchemaType = z.infer<typeof NotificationSchema>
