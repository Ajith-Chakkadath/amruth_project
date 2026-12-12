import { z } from "zod";
import { safeHrefSchema } from "./common";

export const heroDataSchema = z.object({
  badge: z.string().optional(),
  title: z.array(z.string()),
  lede: z.string().optional(),
  description: z.string(),
  primaryAction: z.object({ label: z.string(), href: safeHrefSchema }),
  secondaryAction: z.object({ label: z.string(), href: safeHrefSchema }),
  backgroundImage: z.string(),
  overlayLabel: z.string().optional(),
  overlayText: z.string().optional(),
});

const introStatSchema = z.object({
  value: z.string(),
  label: z.string(),
});

export const introDataSchema = z.object({
  eyebrow: z.string().optional(),
  title: z.array(z.string()),
  description: z.string(),
  highlights: z.array(z.string()).optional(),
  image: z.string().optional(),
  more: z.string().optional(),
  href: safeHrefSchema.optional(),
  icon: z.string().optional(),
  expcount: z.number().optional(),
  stats: z.array(introStatSchema).optional(),
  cardLabel: z.string().optional(),
  cardDescription: z.string().optional(),
  cardLinkLabel: z.string().optional(),
  cardHref: safeHrefSchema.optional(),
});

const globalStandardsPillarSchema = z.object({
  icon: z.string().optional(),
  title: z.string(),
  description: z.string(),
});

export const globalStandardsDataSchema = z.object({
  eyebrow: z.string().optional(),
  title: z.string(),
  description: z.string(),
  pillars: z.array(globalStandardsPillarSchema).min(1),
});

export const clientLogosDataSchema = z.object({
  eyebrow: z.string(),
  logos: z.array(z.string()).min(1),
});

export const ctaDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  action: z.object({ label: z.string(), href: safeHrefSchema }),
});

