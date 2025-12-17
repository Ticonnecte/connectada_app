import { z } from "zod";
import { updateProfileSchema } from "./schema";

export type UpdateProfileForm = z.infer<typeof updateProfileSchema>