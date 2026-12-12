import { z } from "zod";
import { safeHrefSchema } from "./common";

const navItemSchema = z.object({
  label: z.string(),
  href: safeHrefSchema,
  active: z.boolean().optional(),
});

const footerLinkColumnSchema = z.object({
  title: z.string(),
  links: z.array(z.object({ label: z.string(), href: safeHrefSchema })),
});

const footerContactColumnSchema = z.object({
  title: z.string(),
  contact: z.array(
    z.object({
      type: z.enum(["location", "phone", "mail"]),
      value: z.string(),
    }),
  ),
});

const applyNowModalSchema = z.object({
  panelTitle: z.string(),
  panelDescription: z.string(),
  panelHighlights: z.array(z.string()),
  formTitle: z.string(),
  formDescription: z.string(),
  fullNameLabel: z.string(),
  fullNamePlaceholder: z.string(),
  phoneLabel: z.string(),
  phonePlaceholder: z.string(),
  emailLabel: z.string(),
  emailPlaceholder: z.string(),
  cityLabel: z.string(),
  cityPlaceholder: z.string(),
  cityOptions: z.array(z.string()),
  experienceLabel: z.string(),
  experiencePlaceholder: z.string(),
  experienceOptions: z.array(z.string()),
  messageLabel: z.string(),
  messagePlaceholder: z.string(),
  customFields: z.array(
    z.object({
      label: z.string(),
      placeholder: z.string(),
      inputType: z.enum(["text", "email", "number"]),
    }),
  ),
  termsText: z.string(),
  marketingConsentText: z.string(),
  submitLabel: z.string(),
});


export const siteGlobalPayloadSchema = z.object({
  headerBrand: z.string().optional(),
  navItems: z.array(navItemSchema),
  footerColumns: z.array(
    z.union([footerLinkColumnSchema, footerContactColumnSchema]),
  ),
  footerMeta: z.object({
    brand: z.string(),
    description: z.string(),
    social: z.array(
      z.union([
        z.string(),
        z.object({
          label: z.string(),
          href: safeHrefSchema,
          icon: z.string().optional(),
        }),
      ]),
    ),
    copyright: z.string(),
    legal: z.array(
      z.union([z.string(), z.object({ label: z.string(), href: safeHrefSchema })]),
    ),
    ctaLabel: z.string().optional(),
    ctaHref: safeHrefSchema.optional(),
  }),
  logoSrc: z.string().optional(),
  featureFlags: z.record(z.string(), z.boolean()).optional(),
  seoDefaults: z
    .object({
      defaultTitle: z.string().optional(),
      defaultDescription: z.string().optional(),
    })
    .optional(),
  applyNowModal: applyNowModalSchema.optional(),
});

export type SiteGlobalPayload = z.infer<typeof siteGlobalPayloadSchema>;
