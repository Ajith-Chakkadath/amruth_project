"use client";

import { useState } from "react";
import type { z } from "zod";
import type { contactInquiryDataSchema } from "@/schemas/sections";
import StaynexContactIcon from "@/components/icons/StaynexContactIcon";
import { normalizeStaynexContactIcon } from "@/data/staynex-contact-icon-options";
import { theaContactInquiryDefaults } from "@/data/thea-contact-sections";
import {
  mapApiValidationToFieldErrors,
  type ContactFormFieldErrors,
  type ContactFormFieldKey,
  validateContactFormInput,
} from "@/lib/contact-form-validation";

type ContactInquiryContent = z.infer<typeof contactInquiryDataSchema>;

const DEFAULT_HERO_IMAGE = theaContactInquiryDefaults.heroBackgroundImage;

function ContactDetailIcon({ icon, className }: { icon: string; className?: string }) {
  return <StaynexContactIcon name={icon} className={className} size={22} />;
}

function SocialIcon({ platform }: { platform: string }) {
  const key = platform.toLowerCase();
  if (key === "facebook") {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
        <path d="M13.5 22v-8h2.7l.4-3.2H13.5V8.4c0-.9.3-1.6 1.7-1.6h1.7V3.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10.8H8v3.2h2.2V22h3.3z" />
      </svg>
    );
  }
  if (key === "instagram") {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="3.4" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M18.9 3H21l-6.6 7.5L22 21h-5.2l-4.1-5.4L7.8 21H3.7l7.1-8.1L2 3h5.3l3.7 4.9L18.9 3zm-1.8 16.2h1.7L7.1 4.7H5.3l11.8 14.5z" />
    </svg>
  );
}

function isMailIcon(icon: string) {
  return normalizeStaynexContactIcon(icon) === "mail";
}

function isPhoneIcon(icon: string) {
  return normalizeStaynexContactIcon(icon) === "phone";
}

export default function ContactInquirySection({ content }: { content: ContactInquiryContent }) {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [feedback, setFeedback] = useState("");
  const [fieldErrors, setFieldErrors] = useState<ContactFormFieldErrors>({});

  const defaults = theaContactInquiryDefaults;
  const formFields = { ...defaults.formFields, ...content.formFields };
  const matrix = { ...defaults.locationMatrix, ...content.locationMatrix };

  const heroTitle = content.heroTitle?.trim() || defaults.heroTitle;
  const heroDescription = content.heroDescription?.trim() || defaults.heroDescription;
  const heroBackgroundImage =
    content.heroBackgroundImage?.trim() || defaults.heroBackgroundImage || DEFAULT_HERO_IMAGE;
  const hqHeading = content.hqHeading?.trim() || defaults.hqHeading;
  const officeDescription =
    content.officeDescription?.trim() || defaults.officeDescription;
  const hqContacts =
    content.hqContacts && content.hqContacts.length > 0
      ? content.hqContacts
      : defaults.hqContacts;
  const followUsHeading = content.followUsHeading?.trim() || defaults.followUsHeading;
  const socialLinks =
    content.socialLinks && content.socialLinks.length > 0
      ? content.socialLinks
      : defaults.socialLinks;
  const formTitle = content.formTitle?.trim() || defaults.formTitle;
  const formDescription = content.formDescription?.trim() || defaults.formDescription;
  const submitLabel = content.submitLabel?.trim() || defaults.submitLabel;
  const inquiryOptions =
    content.inquiryOptions?.filter((option) => option.trim().length > 0) ??
    defaults.inquiryOptions;

  const fullNameLabel = formFields.fullNameLabel?.trim() || "Full Name";
  const phoneLabel = formFields.phoneLabel?.trim() || "Phone Number";
  const emailLabel = formFields.workEmailLabel?.trim() || "Email Address";
  const requirementLabel = formFields.interestLabel?.trim() || "Requirement Type";
  const detailsLabel = formFields.messageLabel?.trim() || "Details";

  function clearFieldError(field: ContactFormFieldKey) {
    setFieldErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function fieldClass(field: ContactFormFieldKey) {
    return fieldErrors[field]
      ? "staynex-contact__input is-invalid"
      : "staynex-contact__input";
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const input = {
      fullName: String(fd.get("fullName") ?? "").trim(),
      phone: String(fd.get("phone") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      requirementType: String(fd.get("requirementType") ?? "").trim(),
      details: String(fd.get("details") ?? "").trim(),
    };

    const validation = validateContactFormInput(input);
    if (!validation.ok) {
      setStatus("err");
      setFieldErrors(validation.errors);
      setFeedback("");
      return;
    }

    setStatus("loading");
    setFieldErrors({});
    setFeedback("");

    try {
      const res = await fetch("/api/v1/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("err");
        const apiErrors = mapApiValidationToFieldErrors(json?.error?.details);
        if (Object.keys(apiErrors).length > 0) {
          setFieldErrors(apiErrors);
        }
        setFeedback(
          (json?.error?.message as string) ||
            formFields.errorMessage ||
            "Something went wrong. Please try again.",
        );
        return;
      }
      setStatus("ok");
      setFeedback(
        formFields.successMessage || "Thank you. Our consultants will reach out within 24 hours.",
      );
      form.reset();
    } catch {
      setStatus("err");
      setFeedback(formFields.errorMessage || "Network error. Please try again.");
    }
  }

  const mapEmbedUrl = matrix.mapEmbedUrl?.trim();
  const mapImage = matrix.mapImage?.trim();

  return (
    <div className="staynex-contact">
      <section className="staynex-contact__hero" aria-labelledby="staynex-contact-title">
        <img
          className="staynex-contact__hero-image"
          src={heroBackgroundImage}
          alt=""
          width={1920}
          height={480}
          decoding="async"
          fetchPriority="high"
        />
        <div className="staynex-contact__hero-overlay" aria-hidden="true" />
        <div className="staynex-contact__hero-content">
          <h1 id="staynex-contact-title" className="staynex-contact__hero-title">
            {heroTitle}
          </h1>
          <p className="staynex-contact__hero-description">{heroDescription}</p>
        </div>
      </section>

      <section className="staynex-contact__main" aria-label="Contact information and inquiry form">
        <div className="staynex-contact__shell">
          <div className="staynex-contact__body">
            <aside className="staynex-contact__aside" aria-label="Office information">
              <h2 className="staynex-contact__aside-title">{hqHeading}</h2>
              {officeDescription ? (
                <p className="staynex-contact__aside-description">{officeDescription}</p>
              ) : null}
              <ul className="staynex-contact__details">
                {hqContacts.map((item, index) => {
                  const lines =
                    item.lines && item.lines.length > 0
                      ? item.lines
                      : item.value?.trim()
                        ? [item.value.trim()]
                        : [];

                  return (
                    <li key={`${item.label ?? item.icon}-${index}`} className="staynex-contact__detail">
                      <span className="staynex-contact__detail-icon-wrap">
                        <ContactDetailIcon
                          icon={item.icon}
                          className="staynex-contact__detail-icon"
                        />
                      </span>
                      <div className="staynex-contact__detail-body">
                        {item.label ? (
                          <span className="staynex-contact__detail-label">{item.label}</span>
                        ) : null}
                        {lines.map((line) =>
                          isMailIcon(item.icon) ? (
                            <a
                              key={line}
                              className="staynex-contact__detail-value"
                              href={`mailto:${line}`}
                            >
                              {line}
                            </a>
                          ) : isPhoneIcon(item.icon) ? (
                            <a
                              key={line}
                              className="staynex-contact__detail-value"
                              href={`tel:${line.replace(/\s/g, "")}`}
                            >
                              {line}
                            </a>
                          ) : (
                            <span key={line} className="staynex-contact__detail-value">
                              {line}
                            </span>
                          ),
                        )}
                        {item.note ? (
                          <span className="staynex-contact__detail-note">{item.note}</span>
                        ) : null}
                      </div>
                    </li>
                  );
                })}
              </ul>

              {socialLinks.length > 0 ? (
                <div className="staynex-contact__social">
                  <span className="staynex-contact__social-label">{followUsHeading}</span>
                  <div className="staynex-contact__social-links">
                    {socialLinks.map((link) => (
                      <a
                        key={`${link.platform}-${link.href}`}
                        className="staynex-contact__social-link"
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.platform}
                      >
                        <SocialIcon platform={link.platform} />
                      </a>
                    ))}
                  </div>
                </div>
              ) : null}
            </aside>

            <div className="staynex-contact__form-panel">
              <h2 className="staynex-contact__form-title">{formTitle}</h2>
              {formDescription ? (
                <p className="staynex-contact__form-description">{formDescription}</p>
              ) : null}
              <form
                className="staynex-contact__form"
                onSubmit={onSubmit}
                noValidate
                suppressHydrationWarning
              >
                <div className="staynex-contact__form-row">
                  <label className="staynex-contact__field">
                    <span className="staynex-contact__label">{fullNameLabel}</span>
                    <input
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      className={fieldClass("fullName")}
                      placeholder={formFields.fullNamePlaceholder}
                      minLength={2}
                      maxLength={100}
                      aria-invalid={Boolean(fieldErrors.fullName)}
                      aria-describedby={fieldErrors.fullName ? "contact-fullName-error" : undefined}
                      onChange={() => clearFieldError("fullName")}
                      suppressHydrationWarning
                    />
                    {fieldErrors.fullName ? (
                      <p id="contact-fullName-error" className="staynex-contact__field-error">
                        {fieldErrors.fullName}
                      </p>
                    ) : null}
                  </label>
                  <label className="staynex-contact__field">
                    <span className="staynex-contact__label">{phoneLabel}</span>
                    <input
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      className={fieldClass("phone")}
                      placeholder={formFields.phonePlaceholder}
                      aria-invalid={Boolean(fieldErrors.phone)}
                      aria-describedby={fieldErrors.phone ? "contact-phone-error" : undefined}
                      onChange={() => clearFieldError("phone")}
                      suppressHydrationWarning
                    />
                    {fieldErrors.phone ? (
                      <p id="contact-phone-error" className="staynex-contact__field-error">
                        {fieldErrors.phone}
                      </p>
                    ) : (
                      <p className="staynex-contact__field-hint">
                        Include country code, e.g. +971456789012
                      </p>
                    )}
                  </label>
                </div>

                <label className="staynex-contact__field">
                  <span className="staynex-contact__label">{emailLabel}</span>
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    className={fieldClass("email")}
                    placeholder={formFields.workEmailPlaceholder}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
                    onChange={() => clearFieldError("email")}
                    suppressHydrationWarning
                  />
                  {fieldErrors.email ? (
                    <p id="contact-email-error" className="staynex-contact__field-error">
                      {fieldErrors.email}
                    </p>
                  ) : null}
                </label>

                <label className="staynex-contact__field">
                  <span className="staynex-contact__label">{requirementLabel}</span>
                  <span className="staynex-contact__select-wrap">
                    <select
                      name="requirementType"
                      className={`${fieldClass("requirementType")} staynex-contact__select`}
                      defaultValue=""
                      aria-invalid={Boolean(fieldErrors.requirementType)}
                      aria-describedby={
                        fieldErrors.requirementType ? "contact-requirementType-error" : undefined
                      }
                      onChange={() => clearFieldError("requirementType")}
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
                  {fieldErrors.requirementType ? (
                    <p id="contact-requirementType-error" className="staynex-contact__field-error">
                      {fieldErrors.requirementType}
                    </p>
                  ) : null}
                </label>

                <label className="staynex-contact__field">
                  <span className="staynex-contact__label">{detailsLabel}</span>
                  <textarea
                    name="details"
                    rows={5}
                    minLength={20}
                    maxLength={1000}
                    className={`${fieldClass("details")} staynex-contact__textarea`}
                    placeholder={formFields.messagePlaceholder}
                    aria-invalid={Boolean(fieldErrors.details)}
                    aria-describedby={fieldErrors.details ? "contact-details-error" : undefined}
                    onChange={() => clearFieldError("details")}
                    suppressHydrationWarning
                  />
                  {fieldErrors.details ? (
                    <p id="contact-details-error" className="staynex-contact__field-error">
                      {fieldErrors.details}
                    </p>
                  ) : (
                    <p className="staynex-contact__field-hint">Minimum 20 characters.</p>
                  )}
                </label>

                <button
                  type="submit"
                  className="staynex-contact__submit"
                  disabled={status === "loading"}
                  suppressHydrationWarning
                >
                  {status === "loading" ? "Sending…" : submitLabel}
                </button>

                {feedback ? (
                  <p
                    className={`staynex-contact__feedback${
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

      <section className="staynex-contact__map" aria-labelledby="staynex-contact-map-title">
        <div className="staynex-contact__map-media">
          {mapEmbedUrl ? (
            <iframe
              title="Staynex office location map"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="staynex-contact__map-frame"
            />
          ) : mapImage ? (
            <img src={mapImage} alt="" width={1600} height={480} loading="lazy" decoding="async" />
          ) : (
            <div className="staynex-contact__map-fallback" aria-hidden="true" />
          )}
          <article className="staynex-contact__map-card">
            <span className="staynex-contact__map-card-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
                <path
                  d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z"
                  stroke="#FFFFFF"
                  strokeWidth="1.75"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="11" r="2.25" stroke="#FFFFFF" strokeWidth="1.75" />
              </svg>
            </span>
            <div className="staynex-contact__map-card-body">
              <h2 id="staynex-contact-map-title" className="staynex-contact__map-card-title">
                {matrix.label}
              </h2>
              <p className="staynex-contact__map-card-address">
                {matrix.title}
                {matrix.subtitle ? (
                  <>
                    <br />
                    {matrix.subtitle}
                  </>
                ) : null}
              </p>
              {matrix.linkHref ? (
                <a className="staynex-contact__map-link" href={matrix.linkHref} target="_blank" rel="noopener noreferrer">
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
