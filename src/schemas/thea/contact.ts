import { z } from "zod";

export const investmentDataSchema = z.object({
  id: z.string().optional(),
  heading: z.array(z.string()).min(1),
  items: z
    .array(
      z.object({
        icon: z.string(),
        title: z.string(),
        description: z.string(),
      }),
    )
    .min(1),
  quoteText: z.string(),
  quoteAuthor: z.string(),
  quoteRole: z.string(),
});

export const clientLogosDataSchema = z.object({
  eyebrow: z.string().optional(),
  logos: z.array(
    z.object({
      src: z.string(),
      alt: z.string().optional(),
    })
  ).default([]),
});

export const ctaDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  action: z.object({ label: z.string(), href: z.string() }),
});

export const contactDataSchema = z.object({
  headline: z.string(),
  subtext: z.string(),
});

export const contactHeroDataSchema = z.object({
  title: z.array(z.string()),
  description: z.string(),
  stat: z.string(),
  backgroundImage: z.string(),
});

export const industriesHeroDataSchema = z.object({
  badge: z.string(),
  title: z.array(z.string()).min(1),
  description: z.string(),
  primaryAction: z.object({ label: z.string(), href: z.string() }),
  secondaryAction: z.object({ label: z.string(), href: z.string() }),
});

const industriesGridItemSchema = z.object({
  icon: z.string(),
  title: z.string(),
  description: z.string(),
});

export const industriesGridDataSchema = z.object({
  title: z.string(),
  description: z.string(),
  items: z.array(industriesGridItemSchema).min(1),
  partnerCard: z.object({
    title: z.string(),
    description: z.string(),
    href: z.string(),
  }),
});

export const industriesCtaDataSchema = z.object({
  title: z.array(z.string()).min(1),
  description: z.string(),
  primaryAction: z.object({ label: z.string(), href: z.string() }),
  secondaryAction: z.object({ label: z.string(), href: z.string() }),
});

const contactInfoItemSchema = z.object({
  title: z.string(),
  lines: z.array(z.string()),
  icon: z.string(),
});

const contactDepartmentSchema = z.object({
  title: z.string(),
  subtitle: z.string(),
  email: z.string(),
});

const contactFormFieldsSchema = z.object({
  departmentHeading: z.string().optional(),
  fullNameLabel: z.string().optional(),
  fullNamePlaceholder: z.string().optional(),
  companyLabel: z.string().optional(),
  companyPlaceholder: z.string().optional(),
  workEmailLabel: z.string().optional(),
  workEmailPlaceholder: z.string().optional(),
  phoneLabel: z.string().optional(),
  phonePlaceholder: z.string().optional(),
  interestLabel: z.string().optional(),
  interestPlaceholder: z.string().optional(),
  messageLabel: z.string().optional(),
  messagePlaceholder: z.string().optional(),
  disclaimerText: z.string().optional(),
  successMessage: z.string().optional(),
  errorMessage: z.string().optional(),
});

const contactHqItemSchema = z.object({
  icon: z.string(),
  label: z.string().optional(),
  value: z.string(),
  note: z.string().optional(),
});

const contactHoursRowSchema = z.object({
  days: z.string(),
  hours: z.string(),
});

const contactLocationMatrixSchema = z.object({
  label: z.string().optional(),
  title: z.string().optional(),
  subtitle: z.string().optional(),
  mapImage: z.string().optional(),
  mapEmbedUrl: z.string().optional(),
  linkLabel: z.string().optional(),
  linkHref: z.string().optional(),
});

export const contactInquiryDataSchema = z.object({
  heroEyebrow: z.string().optional(),
  heroTitle: z.string().optional(),
  heroTitleLines: z.array(z.string()).optional(),
  heroSideCopy: z.string().optional(),
  submitLabel: z.string().optional(),
  hqHeading: z.string().optional(),
  hqContacts: z.array(contactHqItemSchema).optional(),
  hoursHeading: z.string().optional(),
  hoursRows: z.array(contactHoursRowSchema).optional(),
  complianceText: z.string().optional(),
  locationMatrix: contactLocationMatrixSchema.optional(),
  formFields: contactFormFieldsSchema.optional(),
  formTitle: z.string().optional(),
  formDescription: z.string().optional(),
  inquiryOptions: z.array(z.string()).optional(),
  officeHeading: z.string().optional(),
  officeItems: z.array(contactInfoItemSchema).optional(),
  departmentContacts: z.array(contactDepartmentSchema).optional(),
  mapImage: z.string().optional(),
  mapLabelTitle: z.string().optional(),
  mapLabelSubtitle: z.string().optional(),
});
