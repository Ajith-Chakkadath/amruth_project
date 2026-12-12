import { z } from "zod";
import { safeHrefSchema } from "./common";

const projectsGridItemSchema = z.object({
  category: z.string(),
  title: z.string(),
  image: z.string(),
  imageAlt: z.string().optional(),
});

export const projectsHeroDataSchema = z.object({
  eyebrow: z.string().optional(),
  titleLines: z.array(z.string()).min(1).optional(),
  description: z.string().optional(),
});

export const projectsGridDataSchema = z.object({
  items: z.array(projectsGridItemSchema).min(1).optional(),
});

const projectsIntegrityItemSchema = z.object({
  icon: z.string().optional(),
  title: z.string(),
  description: z.string(),
});

export const projectsIntegrityDataSchema = z.object({
  heading: z.string().optional(),
  description: z.string().optional(),
  items: z.array(projectsIntegrityItemSchema).min(1).optional(),
});

const projectsPartnersPlaceholdersSchema = z.object({
  name: z.string().optional(),
  email: z.string().optional(),
  subject: z.string().optional(),
  message: z.string().optional(),
});

export const projectsPartnersDataSchema = z.object({
  formTitle: z.string().optional(),
  submitLabel: z.string().optional(),
  mapImage: z.string().optional(),
  mapImageAlt: z.string().optional(),
  hqLabel: z.string().optional(),
  hqTitle: z.string().optional(),
  hqAddress: z.string().optional(),
  contactLabel: z.string().optional(),
  contactEmail: z.string().optional(),
  placeholders: projectsPartnersPlaceholdersSchema.optional(),
  successMessage: z.string().optional(),
  errorMessage: z.string().optional(),
});

