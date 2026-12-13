"use client";
import MarketingImage from "@/components/sections/MarketingImage";

import { useMemo, useState } from "react";

import type { z } from "zod";

import type { contactInquiryDataSchema } from "@/schemas/sections";

import EmergencyAsteriskIcon from "@/components/icons/EmergencyAsteriskIcon";

import SitePhoneIcon from "@/components/icons/SitePhoneIcon";
import HeroFeatureIcon from "@/components/sections/home/HeroFeatureIcon";

import { adamClinicContactInquiryDefaults } from "@/data/adam-clinic-contact-sections";

import {
  CONTACT_FORM_FIELDS,
  EMPTY_CONTACT_FORM,
  getFirstContactFormErrorField,
  shouldShowContactFieldError,
  validateContactField,
  validateContactForm,
  type ContactFormField,
  type ContactFormValues,
} from "@/lib/contact-form-validation";

type ContactInquiryContent = z.infer<typeof contactInquiryDataSchema>;

function EmergencyIcon({ className }: { className?: string }) {
  return <EmergencyAsteriskIcon className={className} size={20} />;
}

function PhoneHandsetIcon({ className }: { className?: string }) {
  return <SitePhoneIcon className={className} />;
}

function ContactDetailIcon({
  icon,
  className,
}: {
  icon: string;
  className?: string;
}) {
  if (icon === "phone" || icon === "phoneHandset") {
    return <SitePhoneIcon className={className} />;
  }
  return <HeroFeatureIcon name={icon} className={className} />;
}

function isMailIcon(icon: string) {
  return icon === "mail" || icon === "email";
}

function isPhoneIcon(icon: string) {
  return icon === "phone" || icon === "phoneHandset";
}

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <span id={id} className="adam-contact__field-error" role="alert">
      {message}
    </span>
  );
}

function fieldInputClass(hasError: boolean) {
  return hasError ? "adam-contact__input is-invalid" : "adam-contact__input";
}

function getAllowedMapEmbedUrl(value: string | undefined) {
  if (!value) return "";
  try {
    const url = new URL(value);
    const allowedHosts = new Set([
      "www.google.com",
      "maps.google.com",
      "www.openstreetmap.org",
      "openstreetmap.org",
    ]);
    return url.protocol === "https:" && allowedHosts.has(url.hostname.toLowerCase())
      ? url.toString()
      : "";
  } catch {
    return "";
  }
}

export default function ContactInquirySection({
  content,
}: {
  content: ContactInquiryContent;
}) {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">(
    "idle",
  );

  const [feedback, setFeedback] = useState("");

  const [values, setValues] = useState<ContactFormValues>(EMPTY_CONTACT_FORM);

  const [errors, setErrors] = useState<
    Partial<Record<ContactFormField, string>>
  >({});

  const [touched, setTouched] = useState<
    Partial<Record<ContactFormField, boolean>>
  >({});

  const [submitAttempted, setSubmitAttempted] = useState(false);

  const defaults = adamClinicContactInquiryDefaults;

  const formFields = { ...defaults.formFields, ...content.formFields };

  const emergency = { ...defaults.emergency, ...content.emergency };

  const matrix = { ...defaults.locationMatrix, ...content.locationMatrix };

  const heroTitle = content.heroTitle?.trim() || defaults.heroTitle;

  const heroDescription =
    content.heroDescription?.trim() || defaults.heroDescription;

  const hqHeading = content.hqHeading?.trim() || defaults.hqHeading;

  const hqContacts =
    content.hqContacts && content.hqContacts.length > 0
      ? content.hqContacts
      : defaults.hqContacts;

  const formTitle = content.formTitle?.trim() || defaults.formTitle;

  const submitLabel = content.submitLabel?.trim() || defaults.submitLabel;

  const inquiryOptions =
    content.inquiryOptions?.filter((option) => option.trim().length > 0) ??
    defaults.inquiryOptions;

  const firstNameLabel = formFields.firstNameLabel?.trim() || "First Name";

  const lastNameLabel = formFields.lastNameLabel?.trim() || "Last Name";

  const emailLabel = formFields.workEmailLabel?.trim() || "Email Address";

  const subjectLabel = formFields.interestLabel?.trim() || "Subject";

  const messageLabel = formFields.messageLabel?.trim() || "Message";

  const fieldState = useMemo(() => {
    const state = {} as Record<
      ContactFormField,
      { show: boolean; error?: string }
    >;

    for (const field of CONTACT_FORM_FIELDS) {
      state[field] = {
        show: shouldShowContactFieldError(
          field,
          touched,
          submitAttempted,
          errors[field],
        ),

        error: errors[field],
      };
    }

    return state;
  }, [errors, touched, submitAttempted]);

  function handleFieldChange(field: ContactFormField, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));

    if (touched[field] || submitAttempted) {
      const message = validateContactField(field, value);

      setErrors((prev) => {
        const next = { ...prev };

        if (message) next[field] = message;
        else delete next[field];

        return next;
      });
    }

    if (status !== "idle") {
      setStatus("idle");

      setFeedback("");
    }
  }

  function handleFieldBlur(field: ContactFormField) {
    setTouched((prev) => ({ ...prev, [field]: true }));

    const message = validateContactField(field, values[field]);

    setErrors((prev) => {
      const next = { ...prev };

      if (message) next[field] = message;
      else delete next[field];

      return next;
    });
  }

  function resetForm() {
    setValues(EMPTY_CONTACT_FORM);

    setErrors({});

    setTouched({});

    setSubmitAttempted(false);
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setSubmitAttempted(true);

    const nextErrors = validateContactForm(values);

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");

      setFeedback("");

      const firstErrorField = getFirstContactFormErrorField(nextErrors);

      if (firstErrorField) {
        document.getElementById(`adam-contact-${firstErrorField}`)?.focus();
      }

      return;
    }

    setStatus("loading");

    setFeedback("");

    const body = {
      name: `${values.firstName.trim()} ${values.lastName.trim()}`.trim(),

      email: values.email.trim(),

      phone: "",

      company: "",

      inquiryType: values.subject.trim(),

      message: values.message.trim(),
    };

    try {
      const res = await fetch("/api/v1/contact", {
        method: "POST",

        headers: { "Content-Type": "application/json" },

        body: JSON.stringify(body),
      });

      const json = await res.json().catch(() => ({}));

      if (!res.ok) {
        setStatus("err");

        setFeedback(
          (json?.error?.message as string) ||
            formFields.errorMessage ||
            "Something went wrong. Please try again.",
        );

        return;
      }

      setStatus("ok");

      setFeedback(
        formFields.successMessage ||
          "Thank you. Our team will contact you shortly.",
      );

      resetForm();
    } catch {
      setStatus("err");

      setFeedback(
        formFields.errorMessage || "Network error. Please try again.",
      );
    }
  }

  const mapEmbedUrl = getAllowedMapEmbedUrl(matrix.mapEmbedUrl?.trim());

  const mapImage = matrix.mapImage?.trim();

  return (
    <div className="adam-contact">
      <section
        className="adam-contact__main"
        aria-labelledby="adam-contact-title"
      >
        <div className="adam-contact__shell">
          <header className="adam-contact__hero">
            <h1 id="adam-contact-title" className="adam-contact__title">
              {heroTitle}
            </h1>

            <p className="adam-contact__description">{heroDescription}</p>
          </header>

          <div className="adam-contact__body">
            <aside className="adam-contact__aside" aria-label="Contact details">
              <h2 className="adam-contact__aside-title">{hqHeading}</h2>

              <ul className="adam-contact__details">
                {hqContacts.map((item, index) => {
                  const lines =
                    item.lines && item.lines.length > 0
                      ? item.lines
                      : item.value?.trim()
                        ? [item.value.trim()]
                        : [];

                  return (
                    <li
                      key={`${item.label ?? item.icon}-${index}`}
                      className="adam-contact__detail"
                    >
                      <span className="adam-contact__detail-icon-wrap">
                        <ContactDetailIcon
                          icon={item.icon}
                          className="adam-contact__detail-icon"
                        />
                      </span>

                      <div className="adam-contact__detail-body">
                        {item.label ? (
                          <span className="adam-contact__detail-label">
                            {item.label}
                          </span>
                        ) : null}

                        {lines.map((line) =>
                          isMailIcon(item.icon) ? (
                            <a
                              key={line}
                              className="adam-contact__detail-value"
                              href={`mailto:${line}`}
                            >
                              {line}
                            </a>
                          ) : isPhoneIcon(item.icon) ? (
                            <a
                              key={line}
                              className="adam-contact__detail-value"
                              href={`tel:${line.replace(/\s/g, "")}`}
                            >
                              {line}
                            </a>
                          ) : (
                            <span
                              key={line}
                              className="adam-contact__detail-value"
                            >
                              {line}
                            </span>
                          ),
                        )}

                        {item.note ? (
                          <span className="adam-contact__detail-note">
                            {item.note}
                          </span>
                        ) : null}
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="adam-contact__emergency">
                <div className="adam-contact__emergency-head">
                  <EmergencyIcon className="adam-contact__emergency-icon" />

                  <span className="adam-contact__emergency-badge">
                    {emergency.badge}
                  </span>
                </div>

                <h3 className="adam-contact__emergency-title">
                  {emergency.title}
                </h3>

                <p className="adam-contact__emergency-text">{emergency.text}</p>

                <a
                  className="adam-contact__emergency-btn"
                  href={emergency.buttonHref}
                >
                  <PhoneHandsetIcon className="adam-contact__emergency-btn-icon" />

                  {emergency.buttonLabel}
                </a>
              </div>
            </aside>

            <div className="adam-contact__form-panel">
              <h2 className="adam-contact__form-title">{formTitle}</h2>

              <form
                className="adam-contact__form"
                onSubmit={onSubmit}
                noValidate
              >
                <div className="adam-contact__form-row">
                  <div className="adam-contact__field">
                    <label
                      className="adam-contact__label"
                      htmlFor="adam-contact-firstName"
                    >
                      {firstNameLabel}
                    </label>

                    <input
                      id="adam-contact-firstName"
                      name="firstName"
                      type="text"
                      autoComplete="given-name"
                      className={fieldInputClass(fieldState.firstName.show)}
                      placeholder={formFields.firstNamePlaceholder}
                      value={values.firstName}
                      onChange={(e) =>
                        handleFieldChange("firstName", e.target.value)
                      }
                      onBlur={() => handleFieldBlur("firstName")}
                      aria-required="true"
                      aria-invalid={fieldState.firstName.show}
                      aria-describedby={
                        fieldState.firstName.show
                          ? "adam-contact-firstName-error"
                          : undefined
                      }
                      suppressHydrationWarning
                    />

                    {fieldState.firstName.show && fieldState.firstName.error ? (
                      <FieldError
                        id="adam-contact-firstName-error"
                        message={fieldState.firstName.error}
                      />
                    ) : null}
                  </div>

                  <div className="adam-contact__field">
                    <label
                      className="adam-contact__label"
                      htmlFor="adam-contact-lastName"
                    >
                      {lastNameLabel}
                    </label>

                    <input
                      id="adam-contact-lastName"
                      name="lastName"
                      type="text"
                      autoComplete="family-name"
                      className={fieldInputClass(fieldState.lastName.show)}
                      placeholder={formFields.lastNamePlaceholder}
                      value={values.lastName}
                      onChange={(e) =>
                        handleFieldChange("lastName", e.target.value)
                      }
                      onBlur={() => handleFieldBlur("lastName")}
                      aria-required="true"
                      aria-invalid={fieldState.lastName.show}
                      aria-describedby={
                        fieldState.lastName.show
                          ? "adam-contact-lastName-error"
                          : undefined
                      }
                      suppressHydrationWarning
                    />

                    {fieldState.lastName.show && fieldState.lastName.error ? (
                      <FieldError
                        id="adam-contact-lastName-error"
                        message={fieldState.lastName.error}
                      />
                    ) : null}
                  </div>
                </div>

                <div className="adam-contact__field">
                  <label
                    className="adam-contact__label"
                    htmlFor="adam-contact-email"
                  >
                    {emailLabel}
                  </label>

                  <input
                    id="adam-contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className={fieldInputClass(fieldState.email.show)}
                    placeholder={formFields.workEmailPlaceholder}
                    value={values.email}
                    onChange={(e) => handleFieldChange("email", e.target.value)}
                    onBlur={() => handleFieldBlur("email")}
                    aria-required="true"
                    aria-invalid={fieldState.email.show}
                    aria-describedby={
                      fieldState.email.show
                        ? "adam-contact-email-error"
                        : undefined
                    }
                    suppressHydrationWarning
                  />

                  {fieldState.email.show && fieldState.email.error ? (
                    <FieldError
                      id="adam-contact-email-error"
                      message={fieldState.email.error}
                    />
                  ) : null}
                </div>

                <div className="adam-contact__field">
                  <label
                    className="adam-contact__label"
                    htmlFor="adam-contact-subject"
                  >
                    {subjectLabel}
                  </label>

                  <span className="adam-contact__select-wrap">
                    <select
                      id="adam-contact-subject"
                      name="subject"
                      className={`${fieldInputClass(fieldState.subject.show)} adam-contact__select`}
                      value={values.subject}
                      onChange={(e) =>
                        handleFieldChange("subject", e.target.value)
                      }
                      onBlur={() => handleFieldBlur("subject")}
                      aria-required="true"
                      aria-invalid={fieldState.subject.show}
                      aria-describedby={
                        fieldState.subject.show
                          ? "adam-contact-subject-error"
                          : undefined
                      }
                      suppressHydrationWarning
                    >
                      <option value="" disabled>
                        {formFields.interestPlaceholder}
                      </option>

                      {inquiryOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </span>

                  {fieldState.subject.show && fieldState.subject.error ? (
                    <FieldError
                      id="adam-contact-subject-error"
                      message={fieldState.subject.error}
                    />
                  ) : null}
                </div>

                <div className="adam-contact__field">
                  <label
                    className="adam-contact__label"
                    htmlFor="adam-contact-message"
                  >
                    {messageLabel}
                  </label>

                  <textarea
                    id="adam-contact-message"
                    name="message"
                    rows={5}
                    className={`${fieldInputClass(fieldState.message.show)} adam-contact__textarea`}
                    placeholder={formFields.messagePlaceholder}
                    value={values.message}
                    onChange={(e) =>
                      handleFieldChange("message", e.target.value)
                    }
                    onBlur={() => handleFieldBlur("message")}
                    aria-required="true"
                    aria-invalid={fieldState.message.show}
                    aria-describedby={
                      fieldState.message.show
                        ? "adam-contact-message-error"
                        : undefined
                    }
                    suppressHydrationWarning
                  />

                  {fieldState.message.show && fieldState.message.error ? (
                    <FieldError
                      id="adam-contact-message-error"
                      message={fieldState.message.error}
                    />
                  ) : null}
                </div>

                <button
                  type="submit"
                  className="adam-contact__submit"
                  disabled={status === "loading"}
                  suppressHydrationWarning
                >
                  {status === "loading" ? "Sending…" : submitLabel}
                </button>

                {feedback ? (
                  <p
                    className={`adam-contact__feedback${
                      status === "ok" ? " is-success" : " is-error"
                    }`}
                    role="status"
                  >
                    {feedback}
                  </p>
                ) : null}
              </form>
            </div>
          </div>
        </div>
      </section>

      <section
        className="adam-contact__map"
        aria-labelledby="adam-contact-map-title"
      >
        <div className="adam-contact__map-media">
          {mapEmbedUrl ? (
            <iframe
              title="Clinic location map"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          ) : mapImage ? (
            <MarketingImage
              src={mapImage}
              alt="Adam Clinic location map"
              width={1600}
              height={480}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="adam-contact__map-fallback" aria-hidden="true" />
          )}

          <article className="adam-contact__map-card">
            <span className="adam-contact__map-card-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
                <path
                  d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z"
                  stroke="#FFFFFF"
                  strokeWidth="1.75"
                  strokeLinejoin="round"
                />

                <circle
                  cx="12"
                  cy="11"
                  r="2.25"
                  stroke="#FFFFFF"
                  strokeWidth="1.75"
                />
              </svg>
            </span>

            <div className="adam-contact__map-card-body">
              <h2
                id="adam-contact-map-title"
                className="adam-contact__map-card-title"
              >
                {matrix.label}
              </h2>

              <p className="adam-contact__map-card-address">
                {matrix.title}

                {matrix.subtitle ? (
                  <>
                    <br />

                    {matrix.subtitle}
                  </>
                ) : null}
              </p>

              {matrix.linkHref ? (
                <a className="adam-contact__map-link" href={matrix.linkHref}>
                  {matrix.linkLabel}
                </a>
              ) : null}
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}



