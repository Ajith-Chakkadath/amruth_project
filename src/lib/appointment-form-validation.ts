import {
  normalizeAppointmentPhone,
  parseAppointmentPhone,
} from "@/lib/appointment-phone-country-codes";

export type AppointmentFormValues = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  reason: string;
};

export type AppointmentFormField = keyof AppointmentFormValues;

export const APPOINTMENT_REASON_MAX_LENGTH = 500;

export const EMPTY_APPOINTMENT_FORM: AppointmentFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  reason: "",
};

const EMAIL_PATTERN =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

export function validateFirstName(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) return "First name is required.";
  if (!/^[A-Za-z]+$/.test(trimmed)) return "Only letters are allowed.";
  if (trimmed.length < 2 || trimmed.length > 50) {
    return "First name must be between 2 and 50 characters.";
  }
  return undefined;
}

export function validateLastName(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) return "Last name is required.";
  if (!/^[A-Za-z\s.]+$/.test(trimmed)) return "Only letters are allowed.";
  if (trimmed.length < 1 || trimmed.length > 50) {
    return "Last name must be between 1 and 50 characters.";
  }
  return undefined;
}

export function validateEmail(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) return "Email address is required.";
  if (trimmed.length > 254 || !EMAIL_PATTERN.test(trimmed)) {
    return "Please enter a valid email address.";
  }
  return undefined;
}

export function validatePhone(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) return "Phone number is required.";

  const normalized = normalizeAppointmentPhone(trimmed);
  if (!normalized.startsWith("+")) {
    return "Please include a country code starting with + (e.g. +971).";
  }

  if (!/^\+[\d]+$/.test(normalized)) {
    return "Please enter a valid phone number.";
  }

  const parsed = parseAppointmentPhone(trimmed);
  if (!parsed) {
    return "Please enter a valid country code.";
  }

  const digitCount = parsed.digits.length;
  if (digitCount < 8 || digitCount > 15) {
    return "Phone number must contain 8 to 15 digits.";
  }

  if (parsed.nationalNumber.length < 4) {
    return "Please enter a valid phone number.";
  }

  return undefined;
}

export function validateReason(value: string): string | undefined {
  if (value.length > APPOINTMENT_REASON_MAX_LENGTH) {
    return "Reason for visit cannot exceed 500 characters.";
  }
  return undefined;
}

const FIELD_VALIDATORS: Record<
  AppointmentFormField,
  (value: string) => string | undefined
> = {
  firstName: validateFirstName,
  lastName: validateLastName,
  email: validateEmail,
  phone: validatePhone,
  reason: validateReason,
};

export function validateAppointmentForm(
  values: AppointmentFormValues,
): Partial<Record<AppointmentFormField, string>> {
  const errors: Partial<Record<AppointmentFormField, string>> = {};
  for (const field of Object.keys(FIELD_VALIDATORS) as AppointmentFormField[]) {
    const message = FIELD_VALIDATORS[field](values[field]);
    if (message) errors[field] = message;
  }
  return errors;
}

export function isAppointmentFormValid(values: AppointmentFormValues): boolean {
  return Object.keys(validateAppointmentForm(values)).length === 0;
}

export function shouldShowFieldError(
  field: AppointmentFormField,
  touched: Partial<Record<AppointmentFormField, boolean>>,
  submitAttempted: boolean,
  error?: string,
): boolean {
  return Boolean(error && (touched[field] || submitAttempted));
}
