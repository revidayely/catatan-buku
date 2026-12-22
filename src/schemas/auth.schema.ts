import { z } from "zod";
import type { login } from "../services/auth.service";

export const loginSchema =z.object({
    email:z
    .string()
    .min(1, "Email wajiib diisi")
    .email("Format email tidak valid"),

    password:z
    .string()
    .min(1,"Password wajib diisi")
})

export type LoginFormData = z.infer<typeof loginSchema>