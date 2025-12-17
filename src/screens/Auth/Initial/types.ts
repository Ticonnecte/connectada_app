import { z } from "zod"
import { loginFormschema } from "./scheme"

export type loginFormschemaType = z.infer<typeof loginFormschema>
