import { z } from "zod";

const serviceCardSchema = z.object({
  title: z.string().max(40),
  description: z.string().max(160),
  icon: z.string().optional(),
  iconImage: z.string().optional(),
  category: z.string().max(25).optional(),
  points: z.array(z.string().max(60)).optional(),
});

export const servicesDataSchema = z.object({
  eyebrow: z.string().max(40).optional(),
  title: z.string().max(40),
  description: z.string().max(300),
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
  title: z.string().max(60),
  description: z.string().max(200),
  primaryAction: z.object({ label: z.string().max(25), href: z.string() }),
  secondaryAction: z.object({ label: z.string().max(25), href: z.string() }),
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
  linkHref: z.string().optional(),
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

const servicesCapabilityCardSchema = z.object({
  icon: z.string(),
  title: z.string(),
  description: z.string(),
  image: z.string().optional(),
  features: z.array(z.string()).min(1),
});

export const servicesPageHeroDataSchema = z.object({
  badge: z.string(),
  title: z.string(),
  description: z.string(),
});

export const servicesCapabilityCardsDataSchema = z.object({
  cards: z.array(servicesCapabilityCardSchema).min(1),
});

const servicesSpecializedItemSchema = z.object({
  accent: z.enum(["teal", "blue"]),
  title: z.string(),
  description: z.string(),
});

const servicesSpecializedTileSchema = z.object({
  variant: z.enum(["stat", "image", "brand", "product"]),
  icon: z.string().optional(),
  value: z.string().optional(),
  label: z.string().optional(),
  title: z.string().optional(),
  image: z.string().optional(),
  brandLine: z.string().optional(),
  brandSub: z.string().optional(),
});

export const servicesSpecializedDataSchema = z.object({
  title: z.string(),
  items: z.array(servicesSpecializedItemSchema).min(1),
  tiles: z.array(servicesSpecializedTileSchema).min(4).max(4),
});

const servicesCatalogFilterSchema = z.object({
  id: z.string(),
  label: z.string(),
});

const servicesCatalogProductSchema = z.object({
  title: z.string(),
  category: z.string(),
  filterId: z.string(),
  image: z.string().optional(),
  href: z.string().optional(),
});

export const servicesProductCatalogDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  filters: z.array(servicesCatalogFilterSchema).min(1),
  products: z.array(servicesCatalogProductSchema).min(1),
});

const servicesRegulatoryCertSchema = z.object({
  title: z.string(),
  subtitle: z.string(),
});

const servicesRegulatoryStandardSchema = z.object({
  deviceCategory: z.string(),
  standard: z.string(),
  status: z.string(),
});

export const servicesRegulatoryDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  certifications: z.array(servicesRegulatoryCertSchema).min(1),
  tableTitle: z.string(),
  standards: z.array(servicesRegulatoryStandardSchema).min(1),
});

const servicesFooterLinkSchema = z.object({
  label: z.string(),
  href: z.string(),
});

export const servicesFooterDataSchema = z.object({
  brand: z.string(),
  description: z.string(),
  solutionsTitle: z.string(),
  solutionLinks: z.array(servicesFooterLinkSchema).min(1),
  contactTitle: z.string(),
  phone: z.string(),
  email: z.string(),
  location: z.string(),
  newsletterTitle: z.string(),
  emailPlaceholder: z.string().optional(),
  subscribeLabel: z.string().optional(),
  copyright: z.string(),
});

export const serviceHeroDataSchema = z.object({
  title: z.array(z.string()).min(1),
  description: z.string(),
});
