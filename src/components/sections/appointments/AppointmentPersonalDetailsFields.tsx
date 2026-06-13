"use client";

import {
  type AppointmentFormField,
  type AppointmentFormValues,
  shouldShowFieldError,
} from "@/lib/appointment-form-validation";

type AppointmentPersonalDetailsFieldsProps = {
  firstNameLabel: string;
  lastNameLabel: string;
  emailLabel: string;
  phoneLabel: string;
  phonePlaceholder: string;
  reasonLabel: string;
  values: AppointmentFormValues;
  errors: Partial<Record<AppointmentFormField, string>>;
  touched: Partial<Record<AppointmentFormField, boolean>>;
  submitAttempted: boolean;
  onFieldChange: (field: AppointmentFormField, value: string) => void;
  onFieldBlur: (field: AppointmentFormField) => void;
};

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <span id={id} className="adam-appointment__field-error" role="alert">
      {message}
    </span>
  );
}

function fieldInputClass(hasError: boolean) {
  return hasError ? "adam-appointment__input is-invalid" : "adam-appointment__input";
}

export default function AppointmentPersonalDetailsFields({
  firstNameLabel,
  lastNameLabel,
  emailLabel,
  phoneLabel,
  phonePlaceholder,
  reasonLabel,
  values,
  errors,
  touched,
  submitAttempted,
  onFieldChange,
  onFieldBlur,
}: AppointmentPersonalDetailsFieldsProps) {
  const fields = {
    firstName: {
      show: shouldShowFieldError("firstName", touched, submitAttempted, errors.firstName),
      error: errors.firstName,
    },
    lastName: {
      show: shouldShowFieldError("lastName", touched, submitAttempted, errors.lastName),
      error: errors.lastName,
    },
    email: {
      show: shouldShowFieldError("email", touched, submitAttempted, errors.email),
      error: errors.email,
    },
    phone: {
      show: shouldShowFieldError("phone", touched, submitAttempted, errors.phone),
      error: errors.phone,
    },
    reason: {
      show: shouldShowFieldError("reason", touched, submitAttempted, errors.reason),
      error: errors.reason,
    },
  };

  return (
    <>
      <div className="adam-appointment__form-row">
        <div className="adam-appointment__field">
          <label className="adam-appointment__field-label" htmlFor="adam-appt-firstName">
            {firstNameLabel}
          </label>
          <input
            id="adam-appt-firstName"
            name="firstName"
            type="text"
            autoComplete="given-name"
            className={fieldInputClass(fields.firstName.show)}
            value={values.firstName}
            onChange={(e) => onFieldChange("firstName", e.target.value)}
            onBlur={() => onFieldBlur("firstName")}
            aria-required="true"
            aria-invalid={fields.firstName.show}
            aria-describedby={fields.firstName.show ? "adam-appt-firstName-error" : undefined}
            suppressHydrationWarning
          />
          {fields.firstName.show && fields.firstName.error ? (
            <FieldError id="adam-appt-firstName-error" message={fields.firstName.error} />
          ) : null}
        </div>

        <div className="adam-appointment__field">
          <label className="adam-appointment__field-label" htmlFor="adam-appt-lastName">
            {lastNameLabel}
          </label>
          <input
            id="adam-appt-lastName"
            name="lastName"
            type="text"
            autoComplete="family-name"
            className={fieldInputClass(fields.lastName.show)}
            value={values.lastName}
            onChange={(e) => onFieldChange("lastName", e.target.value)}
            onBlur={() => onFieldBlur("lastName")}
            aria-required="true"
            aria-invalid={fields.lastName.show}
            aria-describedby={fields.lastName.show ? "adam-appt-lastName-error" : undefined}
            suppressHydrationWarning
          />
          {fields.lastName.show && fields.lastName.error ? (
            <FieldError id="adam-appt-lastName-error" message={fields.lastName.error} />
          ) : null}
        </div>
      </div>

      <div className="adam-appointment__field">
        <label className="adam-appointment__field-label" htmlFor="adam-appt-email">
          {emailLabel}
        </label>
        <input
          id="adam-appt-email"
          name="email"
          type="email"
          autoComplete="email"
          className={fieldInputClass(fields.email.show)}
          value={values.email}
          onChange={(e) => onFieldChange("email", e.target.value)}
          onBlur={() => onFieldBlur("email")}
          aria-required="true"
          aria-invalid={fields.email.show}
          aria-describedby={fields.email.show ? "adam-appt-email-error" : undefined}
          suppressHydrationWarning
        />
        {fields.email.show && fields.email.error ? (
          <FieldError id="adam-appt-email-error" message={fields.email.error} />
        ) : null}
      </div>

      <div className="adam-appointment__field">
        <label className="adam-appointment__field-label" htmlFor="adam-appt-phone">
          {phoneLabel}
        </label>
        <input
          id="adam-appt-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          className={fieldInputClass(fields.phone.show)}
          value={values.phone}
          onChange={(e) => onFieldChange("phone", e.target.value)}
          onBlur={() => onFieldBlur("phone")}
          placeholder={phonePlaceholder}
          aria-required="true"
          aria-invalid={fields.phone.show}
          aria-describedby={
            [fields.phone.show ? "adam-appt-phone-error" : null, "adam-appt-phone-hint"]
              .filter(Boolean)
              .join(" ") || undefined
          }
          suppressHydrationWarning
        />
        <span id="adam-appt-phone-hint" className="adam-appointment__field-hint">
          Include country code, e.g. +971 for UAE or +1 for US/Canada.
        </span>
        {fields.phone.show && fields.phone.error ? (
          <FieldError id="adam-appt-phone-error" message={fields.phone.error} />
        ) : null}
      </div>

      <div className="adam-appointment__field">
        <label className="adam-appointment__field-label" htmlFor="adam-appt-reason">
          {reasonLabel}
        </label>
        <textarea
          id="adam-appt-reason"
          name="reason"
          rows={4}
          className={`${fieldInputClass(fields.reason.show)} adam-appointment__textarea`}
          value={values.reason}
          onChange={(e) => onFieldChange("reason", e.target.value)}
          onBlur={() => onFieldBlur("reason")}
          placeholder="Brief description of your symptoms or concerns..."
          aria-invalid={fields.reason.show}
          aria-describedby={fields.reason.show ? "adam-appt-reason-error" : undefined}
          suppressHydrationWarning
        />
        {fields.reason.show && fields.reason.error ? (
          <FieldError id="adam-appt-reason-error" message={fields.reason.error} />
        ) : null}
      </div>
    </>
  );
}
