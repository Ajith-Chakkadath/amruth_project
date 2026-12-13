import { z } from "zod";

export const newsletterSubscribeBodySchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Enter a valid email address"),
  source: z.string().trim().max(200).optional(),
});
