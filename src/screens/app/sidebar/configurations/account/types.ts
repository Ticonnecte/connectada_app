import { z } from "zod"
import { AccountSchema } from "./schema"

export type AccountSchemaType = z.infer<typeof AccountSchema>
