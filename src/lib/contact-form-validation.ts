import { z } from "zod";

export const CONTACT_FORM_FIELD_KEYS = [
  "fullName",
  "phone",
  "email",
  "requirementType",
  "details",
] as const;

export type ContactFormFieldKey = (typeof CONTACT_FORM_FIELD_KEYS)[number];
export type ContactFormFieldErrors = Partial<Record<ContactFormFieldKey, string>>;

const FULL_NAME_REGEX = /^[A-Za-z ]+$/;
const PHONE_WITH_COUNTRY_CODE_REGEX = /^\+[1-9]\d{7,14}$/;

export function normalizeContactPhone(value: string): string {
  return value.trim().replace(/[\s()-]/g, "");
}

export const contactFormBodySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Full name is required.")
    .min(2, "Full name must be at least 2 characters.")
    .max(100, "Full name must be 100 characters or fewer.")
    .regex(FULL_NAME_REGEX, "Full name may only contain letters and spaces."),
  phone: z
    .string()
    .trim()
    .min(1, "Phone number is required.")
    .transform(normalizeContactPhone)
    .refine((value) => value.startsWith("+"), "Include country code (e.g. +971456789012).")
    .refine(
      (value) => PHONE_WITH_COUNTRY_CODE_REGEX.test(value),
      "Phone number must include country code and contain 8–15 digits.",
    ),
  email: z
    .string()
    .trim()
    .min(1, "Email address is required.")
    .email("Enter a valid email address.")
    .max(320, "Email address is too long."),
  company: z.string().max(200).optional().default(""),
  inquiryType: z
    .string()
    .trim()
    .min(1, "Requirement type is required.")
    .max(200, "Requirement type is too long."),
  message: z
    .string()
    .trim()
    .min(1, "Details are required.")
    .min(20, "Details must be at least 20 characters.")
    .max(1000, "Details must be 1000 characters or fewer."),
});

export type ContactFormBody = z.infer<typeof contactFormBodySchema>;

const API_FIELD_TO_FORM_FIELD: Record<string, ContactFormFieldKey> = {
  name: "fullName",
  phone: "phone",
  email: "email",
  inquiryType: "requirementType",
  message: "details",
};

export function mapContactFormInput(input: {
  fullName: string;
  phone: string;
  email: string;
  requirementType: string;
  details: string;
}) {
  return {
    name: input.fullName,
    phone: input.phone,
    email: input.email,
    company: "",
    inquiryType: input.requirementType,
    message: input.details,
  };
}

export function validateContactFormInput(input: {
  fullName: string;
  phone: string;
  email: string;
  requirementType: string;
  details: string;
}):
  | { ok: true; data: ContactFormBody }
  | { ok: false; errors: ContactFormFieldErrors; summary: string[] } {
  const parsed = contactFormBodySchema.safeParse(mapContactFormInput(input));
  if (parsed.success) {
    return { ok: true, data: parsed.data };
  }

  const errors: ContactFormFieldErrors = {};
  const summary: string[] = [];

  for (const issue of parsed.error.issues) {
    const apiField = String(issue.path[0] ?? "");
    const formField = API_FIELD_TO_FORM_FIELD[apiField];
    const message = issue.message;
    if (formField && !errors[formField]) {
      errors[formField] = message;
    }
    if (!summary.includes(message)) {
      summary.push(message);
    }
  }

  return { ok: false, errors, summary };
}

export function mapApiValidationToFieldErrors(details: unknown): ContactFormFieldErrors {
  if (!details || typeof details !== "object") return {};
  const fieldErrors = (details as { fieldErrors?: Record<string, string[]> }).fieldErrors;
  if (!fieldErrors) return {};

  const errors: ContactFormFieldErrors = {};
  for (const [apiField, messages] of Object.entries(fieldErrors)) {
    const formField = API_FIELD_TO_FORM_FIELD[apiField];
    const message = messages?.[0];
    if (formField && message) {
      errors[formField] = message;
    }
  }
  return errors;
}
