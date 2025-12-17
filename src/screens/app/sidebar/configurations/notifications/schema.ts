import { z } from "zod"

export const NotificationSchema = z.object({
  notificationsOn: z.boolean(),
})
