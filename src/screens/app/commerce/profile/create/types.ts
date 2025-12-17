import { z } from "zod";
import { createProfileSchema } from "./schema";

export type CreateProfileSchema = z.infer<typeof createProfileSchema>;