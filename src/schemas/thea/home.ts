import { z } from "zod";

export const heroDataSchema = z.object({
  badge: z.string().max(40).optional(),
  title: z.array(z.string().max(40)),
  lede: z.string().max(100).optional(),
  description: z.string().max(300),
  primaryAction: z.object({ label: z.string().max(25), href: z.string() }),
  secondaryAction: z.object({ label: z.string().max(25), href: z.string() }),
  backgroundImage: z.string().optional(),
  overlayLabel: z.string().max(40).optional(),
  overlayText: z.string().max(100).optional(),
});

const introStatSchema = z.object({
  value: z.string(),
  label: z.string(),
});

export const introDataSchema = z.object({
  eyebrow: z.string().max(40).optional(),
  title: z.array(z.string().max(40)),
  description: z.string().max(500),
  highlights: z.array(z.string().max(60)).optional(),
  image: z.string().optional(),
  more: z.string().max(40).optional(),
  href: z.string().optional(),
  icon: z.string().optional(),
  expcount: z.number().optional(),
  stats: z.array(introStatSchema).optional(),
  cardLabel: z.string().max(40).optional(),
  cardDescription: z.string().max(160).optional(),
  cardLinkLabel: z.string().max(25).optional(),
  cardHref: z.string().optional(),
});

const courseCardSchema = z.object({
  badge: z.string(),
  title: z.string(),
  description: z.string(),
  skills: z.array(z.string()),
  weeks: z.string(),
  image: z.string(),
  category: z.string().optional(),
  level: z.string().optional(),
});

export const coursesCatalogDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  categories: z.array(z.string()),
  levels: z.array(z.string()),
  durations: z.array(z.string()),
  courses: z.array(courseCardSchema).min(1),
});

export const whyChooseItemSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  icon: z.string(),
  tags: z.array(z.string()).optional(),
});

export const whyChooseDataSchema = z.object({
  title: z.string(),
  subheading: z.string().optional(),
  items: z.array(whyChooseItemSchema),
});

const incubationStepSchema = z.object({
  number: z.number(),
  title: z.string(),
  description: z.string(),
});

export const homeIncubationHighlightDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  steps: z.array(incubationStepSchema).length(3),
  image: z.string(),
  stat: z.object({
    value: z.string(),
    label: z.string(),
  }),
});

const incubationRoadmapItemSchema = z.object({
  title: z.string(),
  description: z.string(),
  points: z.array(z.string()).default([]),
  image: z.string(),
});

const incubationPortfolioMetricSchema = z.object({
  value: z.string(),
  label: z.string(),
});

const incubationPortfolioCardSchema = z.object({
  category: z.string(),
  title: z.string(),
  description: z.string(),
  metrics: z.array(incubationPortfolioMetricSchema).min(1),
  image: z.string().optional(),
});

const incubationApplicationFieldSchema = z.object({
  label: z.string(),
  placeholder: z.string(),
});

export const incubationDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  steps: z.array(incubationStepSchema).min(1),
  image: z.string(),
  stat: z.object({
    value: z.string(),
    label: z.string(),
  }),
  badge: z.string().optional(),
  heroTitleLines: z.array(z.string()).optional(),
  heroDescription: z.string().optional(),
  primaryAction: z.object({ label: z.string(), href: z.string() }).optional(),
  secondaryAction: z.object({ label: z.string(), href: z.string() }).optional(),
  roadmapTitle: z.string().optional(),
  roadmapSubtitle: z.string().optional(),
  roadmapItems: z.array(incubationRoadmapItemSchema).optional(),
  portfolioTitle: z.string().optional(),
  portfolioDescription: z.string().optional(),
  portfolioAction: z.object({ label: z.string(), href: z.string() }).optional(),
  portfolioCards: z.array(incubationPortfolioCardSchema).optional(),
  applicationTitle: z.string().optional(),
  applicationDescription: z.string().optional(),
  applicationFields: z.array(incubationApplicationFieldSchema).optional(),
  applicationSubmitLabel: z.string().optional(),
  applicationNote: z.string().optional(),
});

const globalStandardsPillarSchema = z.object({
  icon: z.string().optional(),
  title: z.string(),
  description: z.string(),
});

export const globalStandardsDataSchema = z.object({
  eyebrow: z.string().max(40).optional(),
  title: z.string().max(40),
  description: z.string().max(300),
  pillars: z.array(globalStandardsPillarSchema).min(1),
});

export const homeAboutDataSchema = z.object({
  title: z.string().max(60),
  description: z.string().max(500),
  description2: z.string().max(500).optional(),
  image: z.string().optional(),
  missionTitle: z.string().max(40),
  missionText: z.string().max(300),
  visionTitle: z.string().max(40),
  visionText: z.string().max(300),
});

const homeServiceItemSchema = z.object({
  icon: z.string(),
  title: z.string(),
  description: z.string(),
});

export const homeServicesGridDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  items: z.array(homeServiceItemSchema).min(1),
});

const homeProductCategorySchema = z.object({
  layout: z.enum(["tall", "wide", "small"]).optional(),
  title: z.string(),
  description: z.string().optional(),
  image: z.string().optional(),
  theme: z.enum(["pharma", "equipment", "surgical", "consumables"]).optional(),
});

export const homeProductCategoriesDataSchema = z.object({
  title: z.string().max(60),
  categories: z.array(homeProductCategorySchema).min(4),
});

const homeTrustedByItemSchema = z.object({
  icon: z.string(),
  label: z.string(),
});

export const homeTrustedByDataSchema = z.object({
  title: z.string(),
  items: z.array(homeTrustedByItemSchema).min(1),
});

const homeQuickInquiryContactSchema = z.object({
  icon: z.enum(["phone", "mail", "location"]),
  value: z.string(),
});

export const homeQuickInquiryDataSchema = z.object({
  title: z.string().max(60),
  description: z.string().max(300),
  contacts: z.array(homeQuickInquiryContactSchema).min(1),
  submitLabel: z.string().max(25).optional(),
  serviceOptions: z.array(z.string().max(40)).optional(),
  successMessage: z.string().max(100).optional(),
  errorMessage: z.string().max(100).optional(),
});

const homeWhyChooseItemSchema = z.object({
  icon: z.string(),
  title: z.string(),
  description: z.string(),
});

export const homeWhyChooseDataSchema = z.object({
  title: z.string().max(60),
  items: z.array(homeWhyChooseItemSchema).min(1),
  image: z.string().optional(),
});
