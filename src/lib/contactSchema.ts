import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Ingresa al menos 2 caracteres").max(80, "Máximo 80 caracteres"),
  email: z.string().trim().email("Ingresa un email válido"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s-]{7,15}$/, "Ingresa un teléfono válido")
    .optional()
    .or(z.literal("")),
  comment: z.string().trim().min(10, "Escribe al menos 10 caracteres").max(1000, "Máximo 1000 caracteres"),
});

export type ContactForm = z.infer<typeof contactSchema>;

// Mantener sincronizado con COMMENT_MAX en components/ContactForm.tsx.
export const COMMENT_MAX = 1000;
