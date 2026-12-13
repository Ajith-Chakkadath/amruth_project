import { z } from "zod";

export const navItemSchema = z.object({
  label: z.string(),
  href: z.string(),
  active: z.boolean().optional(),
});

export const footerLinkColumnSchema = z.object({
  title: z.string(),
  links: z.array(z.object({ label: z.string(), href: z.string() })),
});

export const footerContactColumnSchema = z.object({
  title: z.string(),
  contact: z.array(
    z.object({
      type: z.enum(["location", "phone", "mail"]),
      value: z.string(),
    }),
  ),
});

export const footerBodyColumnSchema = z.object({
  title: z.string(),
  body: z.string(),
});

export const applyNowModalSchema = z.object({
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
