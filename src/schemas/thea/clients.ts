import { z } from "zod";

const clientsHeroCertSchema = z.object({
  label: z.string(),
});

export const clientsPageHeroDataSchema = z.object({
  badge: z.string().max(40),
  titleLead: z.string().max(40),
  titleHighlight: z.string().max(40),
  titleAfter: z.string().max(40),
  description: z.string().max(300),
  backgroundImage: z.string().optional(),
  certifications: z.array(clientsHeroCertSchema).min(1),
});

const clientsSectorCardSchema = z.object({
  layout: z.enum(["featured", "standard"]),
  variant: z.enum(["light", "dark"]),
  icon: z.string(),
  title: z.string(),
  description: z.string(),
  bullets: z.array(z.string()).optional(),
  image: z.string().optional(),
  showFamilyDecor: z.boolean().optional(),
});

export const clientsSectorsDataSchema = z.object({
  title: z.string(),
  titleAccent: z.string().optional(),
  cards: z.array(clientsSectorCardSchema).min(1),
});

const clientsComplianceBadgeSchema = z.object({
  label: z.string(),
});

const clientsComplianceCertSchema = z.object({
  icon: z.string(),
  label: z.string(),
});

export const clientsComplianceDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  approvalBadges: z.array(clientsComplianceBadgeSchema).min(1),
  certifications: z.array(clientsComplianceCertSchema).min(1),
});

const clientsTrustedLogoSchema = z.object({
  src: z.string(),
  alt: z.string().optional(),
});

export const clientsTrustedByDataSchema = z.object({
  title: z.string(),
  logos: z.array(clientsTrustedLogoSchema).min(1),
});

const clientsCtaActionSchema = z.object({
  label: z.string(),
  href: z.string(),
});

export const clientsPartnerCtaDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  primaryAction: clientsCtaActionSchema,
  secondaryAction: clientsCtaActionSchema,
});
