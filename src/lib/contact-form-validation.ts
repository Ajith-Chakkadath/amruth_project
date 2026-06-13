import {
  validateEmail,
  validateFirstName,
  validateLastName,
} from "@/lib/appointment-form-validation";

export type ContactFormValues = {
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
  message: string;
};

export type ContactFormField = keyof ContactFormValues;

export const CONTACT_MESSAGE_MAX_LENGTH = 8000;
export const CONTACT_MESSAGE_MIN_LENGTH = 10;

export const EMPTY_CONTACT_FORM: ContactFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  subject: "",
  message: "",
};

export function validateSubject(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) return "Please select a subject.";
  if (trimmed.length > 200) return "Subject must be 200 characters or less.";
  return undefined;
}

export function validateMessage(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) return "Message is required.";
  if (trimmed.length < CONTACT_MESSAGE_MIN_LENGTH) {
    return `Message must be at least ${CONTACT_MESSAGE_MIN_LENGTH} characters.`;
  }
  if (value.length > CONTACT_MESSAGE_MAX_LENGTH) {
    return `Message cannot exceed ${CONTACT_MESSAGE_MAX_LENGTH} characters.`;
  }
  return undefined;
}

const FIELD_VALIDATORS: Record<ContactFormField, (value: string) => string | undefined> = {
  firstName: validateFirstName,
  lastName: validateLastName,
  email: validateEmail,
  subject: validateSubject,
  message: validateMessage,
};

export function validateContactForm(
  values: ContactFormValues,
): Partial<Record<ContactFormField, string>> {
  const errors: Partial<Record<ContactFormField, string>> = {};
  for (const field of Object.keys(FIELD_VALIDATORS) as ContactFormField[]) {
    const message = FIELD_VALIDATORS[field](values[field]);
    if (message) errors[field] = message;
  }
  return errors;
}

export function isContactFormValid(values: ContactFormValues): boolean {
  return Object.keys(validateContactForm(values)).length === 0;
}

export function shouldShowContactFieldError(
  field: ContactFormField,
  touched: Partial<Record<ContactFormField, boolean>>,
  submitAttempted: boolean,
  error?: string,
): boolean {
  return Boolean(error && (touched[field] || submitAttempted));
}

export const CONTACT_FORM_FIELDS: ContactFormField[] = [
  "firstName",
  "lastName",
  "email",
  "subject",
  "message",
];

export function getFirstContactFormErrorField(
  errors: Partial<Record<ContactFormField, string>>,
): ContactFormField | undefined {
  const order: ContactFormField[] = [
    "firstName",
    "lastName",
    "email",
    "subject",
    "message",
  ];
  return order.find((field) => errors[field]);
}

export function validateContactField(
  field: ContactFormField,
  value: string,
): string | undefined {
  return FIELD_VALIDATORS[field](value);
}

export { validateEmail, validateFirstName, validateLastName } from "@/lib/appointment-form-validation";
