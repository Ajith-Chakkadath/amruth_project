import { z } from "zod";
import { safeHrefSchema } from "./common";

const serviceCardSchema = z.object({
  title: z.string(),
  description: z.string(),
  icon: z.string().optional(),
  iconImage: z.string().optional(),
  category: z.string().optional(),
  points: z.array(z.string()).optional(),
});


export const servicesDataSchema = z.object({
  eyebrow: z.string().optional(),
  title: z.string(),
  description: z.string(),
  backgroundImage: z.string().optional(),
  cards: z.array(serviceCardSchema),
});

export const servicesAccordionDataSchema = z.object({
  cards: z.array(serviceCardSchema).min(1),
});

const servicesGridCardSchema = z.object({
  category: z.string(),
  title: z.string(),
  description: z.string(),
  features: z.array(z.string()),
  cta: z.string(),
  icon: z.string().optional(),
});

export const servicesGridDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  filters: z.array(z.string()).min(1),
  cards: z.array(servicesGridCardSchema).min(1),
});

export const servicesCtaDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  primaryAction: z.object({ label: z.string(), href: safeHrefSchema }),
  secondaryAction: z.object({ label: z.string(), href: safeHrefSchema }),
});

const servicesLicensingRowSchema = z.object({
  licenseNumber: z.string(),
  authority: z.string(),
  legalType: z.string(),
  location: z.string(),
  status: z.string().optional(),
});

const servicesLicensingCardSchema = z.object({
  title: z.string(),
  description: z.string(),
  linkLabel: z.string(),
  linkHref: safeHrefSchema.optional(),
  icon: z.string().optional(),
});

export const servicesLicensingDataSchema = z.object({
  eyebrow: z.string().optional(),
  title: z.array(z.string()).optional(),
  description: z.string().optional(),
  cards: z.array(servicesLicensingCardSchema).optional(),
  licenses: z.array(servicesLicensingRowSchema).optional(),
  complianceNotice: z.string().optional(),
  reliabilityTitle: z.string().optional(),
  reliabilityDescription: z.string().optional(),
});


export const serviceHeroDataSchema = z.object({
  title: z.array(z.string()).min(1),
  description: z.string(),
});

