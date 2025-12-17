import { z } from "zod";
import { registerProductSchema } from "./schema";
import { CommerceProfileRegisterProductViewModel } from "./viewmodel";

export type RegisterProductForm = z.infer<typeof registerProductSchema>

export type CommerceProfileRegisterProductViewProps = ReturnType<typeof CommerceProfileRegisterProductViewModel>;