import { z } from "zod"
import { changePassowrdSchema } from "./schema"

export type ChangePasswordForm = z.infer<typeof changePassowrdSchema>