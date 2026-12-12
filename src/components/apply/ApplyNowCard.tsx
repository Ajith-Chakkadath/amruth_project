"use client";

import { useState } from "react";

export type ApplyNowModalContent = {
  panelTitle: string;
  panelDescription: string;
  panelHighlights: string[];
  formTitle: string;
  formDescription: string;
  fullNameLabel: string;
  fullNamePlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  cityLabel: string;
  cityPlaceholder: string;
  cityOptions: string[];
  experienceLabel: string;
  experiencePlaceholder: string;
  experienceOptions: string[];
  messageLabel: string;
  messagePlaceholder: string;
  customFields: Array<{
    label: string;
    placeholder: string;
    inputType: "text" | "email" | "number";
  }>;
  termsText: string;
  marketingConsentText: string;
  submitLabel: string;
};

export default function ApplyNowCard({ content }: { content: ApplyNowModalContent }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setFeedback(null);

    const form = new FormData(event.currentTarget);
    const customFields = content.customFields
      .map((field, index) => `${field.label}: ${String(form.get(`custom-${index}`) ?? "").trim()}`)
      .filter((field) => !field.endsWith(":"));
    const message = [
      String(form.get("message") ?? "").trim(),
      `City: ${String(form.get("city") ?? "").trim()}`,
      `Experience: ${String(form.get("experience") ?? "").trim()}`,
      ...customFields,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const response = await fetch("/api/v1/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(form.get("fullName") ?? "").trim(),
          email: String(form.get("email") ?? "").trim(),
          phone: String(form.get("phone") ?? "").trim(),
          company: String(form.get("city") ?? "").trim(),
          inquiryType: "Apply Now",
          message,
          source: "contact",
          website: "",
        }),
      });
      const json = await response.json();
      if (!response.ok) throw new Error(json?.error?.message ?? "Unable to submit application");
      setStatus("success");
      setFeedback("Application received.");
      event.currentTarget.reset();
    } catch (error) {
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : "Unable to submit application");
    }
  }

  return (
    <div className="apply-now-card">
      <aside className="apply-now-panel">
        <h1>{content.panelTitle}</h1>
        <p>{content.panelDescription}</p>
        <ul>
          {content.panelHighlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </aside>

      <div className="apply-now-form-wrap">
        <h2>{content.formTitle}</h2>
        <p>{content.formDescription}</p>

        <form className="apply-now-form" onSubmit={handleSubmit}>
          <label>
            <span>{content.fullNameLabel}</span>
            <input name="fullName" type="text" placeholder={content.fullNamePlaceholder} required />
          </label>

          <div className="apply-now-form__row">
            <label>
              <span>{content.phoneLabel}</span>
              <input name="phone" type="text" placeholder={content.phonePlaceholder} />
            </label>
            <label>
              <span>{content.emailLabel}</span>
              <input name="email" type="email" placeholder={content.emailPlaceholder} required />
            </label>
          </div>

          <div className="apply-now-form__row">
            <label>
              <span>{content.cityLabel}</span>
              <select name="city" defaultValue="">
                <option value="" disabled>
                  {content.cityPlaceholder}
                </option>
                {content.cityOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
            <label>
              <span>{content.experienceLabel}</span>
              <select name="experience" defaultValue="">
                <option value="" disabled>
                  {content.experiencePlaceholder}
                </option>
                {content.experienceOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
          </div>

          <label>
            <span>{content.messageLabel}</span>
            <textarea name="message" rows={4} placeholder={content.messagePlaceholder} required />
          </label>
          {content.customFields.map((field, index) => (
            <label key={`${field.label}-${index}`}>
              <span>{field.label}</span>
              <input name={`custom-${index}`} type={field.inputType} placeholder={field.placeholder} />
            </label>
          ))}

          <label className="apply-now-form__check">
            <input type="checkbox" />
            <span>{content.termsText}</span>
          </label>
          <label className="apply-now-form__check">
            <input type="checkbox" />
            <span>{content.marketingConsentText}</span>
          </label>

          <button type="submit" disabled={status === "loading"}>
            {status === "loading" ? "Submitting..." : content.submitLabel}
          </button>
          {feedback ? (
            <p className={status === "success" ? "contact-form__ok" : "contact-form__err"} role="status">
              {feedback}
            </p>
          ) : null}
        </form>
      </div>
    </div>
  );
}
