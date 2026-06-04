"use client";

import { useState } from "react";
import type { z } from "zod";
import type { contactInquiryDataSchema } from "@/schemas/sections";
import EmergencyAsteriskIcon from "@/components/icons/EmergencyAsteriskIcon";
import HeroFeatureIcon from "@/components/sections/home/HeroFeatureIcon";
import { theaContactInquiryDefaults } from "@/data/thea-contact-sections";

type ContactInquiryContent = z.infer<typeof contactInquiryDataSchema>;

function EmergencyIcon({ className }: { className?: string }) {
  return <EmergencyAsteriskIcon className={className} size={20} />;
}

function PhoneHandsetIcon({ className }: { className?: string }) {
  return <HeroFeatureIcon name="phone" className={className} />;
}

function ContactDetailIcon({ icon, className }: { icon: string; className?: string }) {
  return <HeroFeatureIcon name={icon} className={className} />;
}

function isMailIcon(icon: string) {
  return icon === "mail" || icon === "email";
}

function isPhoneIcon(icon: string) {
  return icon === "phone" || icon === "phoneHandset";
}

export default function ContactInquirySection({ content }: { content: ContactInquiryContent }) {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [feedback, setFeedback] = useState("");

  const defaults = theaContactInquiryDefaults;
  const formFields = { ...defaults.formFields, ...content.formFields };
  const emergency = { ...defaults.emergency, ...content.emergency };
  const matrix = { ...defaults.locationMatrix, ...content.locationMatrix };

  const heroTitle = content.heroTitle?.trim() || defaults.heroTitle;
  const heroDescription = content.heroDescription?.trim() || defaults.heroDescription;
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

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = e.currentTarget;
    const fd = new FormData(form);
    const firstName = String(fd.get("firstName") ?? "").trim();
    const lastName = String(fd.get("lastName") ?? "").trim();
    const body = {
      name: `${firstName} ${lastName}`.trim(),
      email: String(fd.get("email") ?? ""),
      phone: "",
      company: "",
      inquiryType: String(fd.get("subject") ?? ""),
      message: String(fd.get("message") ?? ""),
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
      setFeedback(formFields.successMessage || "Thank you. Our team will contact you shortly.");
      form.reset();
    } catch {
      setStatus("err");
      setFeedback(formFields.errorMessage || "Network error. Please try again.");
    }
  }

  const mapEmbedUrl = matrix.mapEmbedUrl?.trim();
  const mapImage = matrix.mapImage?.trim();

  return (
    <div className="adam-contact">
      <section className="adam-contact__main" aria-labelledby="adam-contact-title">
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
                    <li key={`${item.label ?? item.icon}-${index}`} className="adam-contact__detail">
                      <span className="adam-contact__detail-icon-wrap">
                        <ContactDetailIcon
                          icon={item.icon}
                          className="adam-contact__detail-icon"
                        />
                      </span>
                      <div className="adam-contact__detail-body">
                        {item.label ? (
                          <span className="adam-contact__detail-label">{item.label}</span>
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
                            <span key={line} className="adam-contact__detail-value">
                              {line}
                            </span>
                          ),
                        )}
                        {item.note ? (
                          <span className="adam-contact__detail-note">{item.note}</span>
                        ) : null}
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="adam-contact__emergency">
                <div className="adam-contact__emergency-head">
                  <EmergencyIcon className="adam-contact__emergency-icon" />
                  <span className="adam-contact__emergency-badge">{emergency.badge}</span>
                </div>
                <h3 className="adam-contact__emergency-title">{emergency.title}</h3>
                <p className="adam-contact__emergency-text">{emergency.text}</p>
                <a className="adam-contact__emergency-btn" href={emergency.buttonHref}>
                  <PhoneHandsetIcon className="adam-contact__emergency-btn-icon" />
                  {emergency.buttonLabel}
                </a>
              </div>
            </aside>

            <div className="adam-contact__form-panel">
              <h2 className="adam-contact__form-title">{formTitle}</h2>
              <form className="adam-contact__form" onSubmit={onSubmit} noValidate>
                <div className="adam-contact__form-row">
                  <label className="adam-contact__field">
                    <span className="adam-contact__label">{firstNameLabel}</span>
                    <input
                      name="firstName"
                      type="text"
                      required
                      autoComplete="given-name"
                      className="adam-contact__input"
                      placeholder={formFields.firstNamePlaceholder}
                    />
                  </label>
                  <label className="adam-contact__field">
                    <span className="adam-contact__label">{lastNameLabel}</span>
                    <input
                      name="lastName"
                      type="text"
                      required
                      autoComplete="family-name"
                      className="adam-contact__input"
                      placeholder={formFields.lastNamePlaceholder}
                    />
                  </label>
                </div>

                <label className="adam-contact__field">
                  <span className="adam-contact__label">{emailLabel}</span>
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="adam-contact__input"
                    placeholder={formFields.workEmailPlaceholder}
                  />
                </label>

                <label className="adam-contact__field">
                  <span className="adam-contact__label">{subjectLabel}</span>
                  <span className="adam-contact__select-wrap">
                    <select
                      name="subject"
                      required
                      className="adam-contact__input adam-contact__select"
                      defaultValue=""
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
                </label>

                <label className="adam-contact__field">
                  <span className="adam-contact__label">{messageLabel}</span>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    className="adam-contact__input adam-contact__textarea"
                    placeholder={formFields.messagePlaceholder}
                  />
                </label>

                <button
                  type="submit"
                  className="adam-contact__submit"
                  disabled={status === "loading"}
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

      <section className="adam-contact__map" aria-labelledby="adam-contact-map-title">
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
            <img src={mapImage} alt="" width={1600} height={480} loading="lazy" decoding="async" />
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
                <circle cx="12" cy="11" r="2.25" stroke="#FFFFFF" strokeWidth="1.75" />
              </svg>
            </span>
            <div className="adam-contact__map-card-body">
              <h2 id="adam-contact-map-title" className="adam-contact__map-card-title">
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
