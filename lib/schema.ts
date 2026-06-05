import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Le nom doit contenir au moins 2 caractères")
    .max(100, "Le nom est trop long"),
  email: z
    .string()
    .email("Adresse email invalide")
    .min(1, "L'email est requis"),
  subject: z
    .string()
    .min(5, "Le sujet doit contenir au moins 5 caractères")
    .max(200, "Le sujet est trop long"),
  message: z
    .string()
    .min(20, "Le message doit contenir au moins 20 caractères")
    .max(5000, "Le message est trop long"),
  budget: z.string().optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
