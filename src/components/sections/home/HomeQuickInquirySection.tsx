"use client";

import { useState } from "react";
import type { z } from "zod";
import type { homeQuickInquiryDataSchema } from "@/schemas/sections";
import SitePhoneIcon from "@/components/icons/SitePhoneIcon";
import HeroFeatureIcon from "@/components/sections/home/HeroFeatureIcon";

type HomeQuickInquiryContent = z.infer<typeof homeQuickInquiryDataSchema>;

const DEFAULT_CONTACTS = [
  { icon: "phone" as const, value: "+971 XXX XXXX" },
  { icon: "mail" as const, value: "care@adamclinic.com" },
  { icon: "location" as const, value: "Dubai, United Arab Emirates" },
];

const DEFAULT_SERVICE_OPTIONS = [
  "Equipment Trading",
  "Drug Store",
  "Medical Equipment Rental",
  "Para Pharmaceutical Products",
  "Surgical Articles Trading",
  "Equipment Management",
];

export default function HomeQuickInquirySection({
  content,
  anchorId,
}: {
  content: HomeQuickInquiryContent;
  anchorId?: string;
}) {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [feedback, setFeedback] = useState("");

  const title = content.title?.trim() || "Quick Inquiry";
  const description =
    content.description?.trim() ||
    "Ready to streamline your medical supply chain? Send us your requirements and our procurement specialists will contact you within 24 hours.";
  const contacts =
    content.contacts && content.contacts.length > 0 ? content.contacts : DEFAULT_CONTACTS;
  const serviceOptions =
    content.serviceOptions && content.serviceOptions.length > 0
      ? content.serviceOptions
      : DEFAULT_SERVICE_OPTIONS;
  const submitLabel = content.submitLabel?.trim() || "Send Message";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = e.currentTarget;
    const fd = new FormData(form);
    const body = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: "",
      company: String(fd.get("facility") ?? ""),
      inquiryType: String(fd.get("serviceType") ?? ""),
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
            content.errorMessage ||
            "Something went wrong. Please try again.",
        );
        return;
      }
      setStatus("ok");
      setFeedback(
        content.successMessage ||
          "Thank you — our team will contact you within 24 hours.",
      );
      form.reset();
    } catch {
      setStatus("err");
      setFeedback(content.errorMessage || "Network error. Please try again.");
    }
  }

  return (
    <section className="adam-clinic-inquiry" id={anchorId ?? undefined}>
      <div className="adam-clinic-inquiry__shell">
        <div className="adam-clinic-inquiry__card">
          <div className="adam-clinic-inquiry__info">
            <h2 className="adam-clinic-inquiry__title">{title}</h2>
            <p className="adam-clinic-inquiry__description">{description}</p>
            <ul className="adam-clinic-inquiry__contacts">
              {contacts.map((item, index) => (
                <li key={`${item.icon}-${index}`} className="adam-clinic-inquiry__contact">
                  <span className="adam-clinic-inquiry__contact-icon" aria-hidden="true">
                    {item.icon === "phone" ? (
                      <SitePhoneIcon className="adam-clinic-inquiry__contact-icon-svg" />
                    ) : (
                      <HeroFeatureIcon
                        name={item.icon}
                        className="adam-clinic-inquiry__contact-icon-svg"
                      />
                    )}
                  </span>
                  {item.icon === "mail" ? (
                    <a className="adam-clinic-inquiry__contact-value" href={`mailto:${item.value}`}>
                      {item.value}
                    </a>
                  ) : item.icon === "phone" ? (
                    <a
                      className="adam-clinic-inquiry__contact-value"
                      href={`tel:${item.value.replace(/\s/g, "")}`}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="adam-clinic-inquiry__contact-value">{item.value}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <form className="adam-clinic-inquiry__form" onSubmit={onSubmit} noValidate suppressHydrationWarning>
            <div className="adam-clinic-inquiry__form-row">
              <label className="adam-clinic-inquiry__field">
                <span className="adam-clinic-inquiry__label">NAME</span>
                <input
                  suppressHydrationWarning
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className="adam-clinic-inquiry__input"
                  placeholder="Enter your name"
                />
              </label>
              <label className="adam-clinic-inquiry__field">
                <span className="adam-clinic-inquiry__label">EMAIL</span>
                <input
                  suppressHydrationWarning
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="adam-clinic-inquiry__input"
                  placeholder="Enter your email"
                />
              </label>
            </div>

            <label className="adam-clinic-inquiry__field">
              <span className="adam-clinic-inquiry__label">FACILITY NAME</span>
              <input
                suppressHydrationWarning
                name="facility"
                type="text"
                className="adam-clinic-inquiry__input"
                placeholder="Clinic or Hospital Name"
              />
            </label>

            <label className="adam-clinic-inquiry__field">
              <span className="adam-clinic-inquiry__label">SERVICE TYPE</span>
              <span className="adam-clinic-inquiry__select-wrap">
                <select
                  suppressHydrationWarning
                  name="serviceType"
                  className="adam-clinic-inquiry__select"
                  defaultValue={serviceOptions[0]}
                >
                  {serviceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </span>
            </label>

            <label className="adam-clinic-inquiry__field adam-clinic-inquiry__field--area">
              <span className="adam-clinic-inquiry__label">MESSAGE</span>
              <textarea
                suppressHydrationWarning
                name="message"
                required
                rows={4}
                className="adam-clinic-inquiry__input adam-clinic-inquiry__textarea"
                placeholder="Your requirements..."
              />
            </label>

            <button
              suppressHydrationWarning
              type="submit"
              className="adam-clinic-inquiry__submit"
              disabled={status === "loading"}
            >
              {status === "loading" ? "Sending..." : submitLabel}
            </button>

            {feedback ? (
              <p
                className={
                  status === "ok"
                    ? "adam-clinic-inquiry__feedback adam-clinic-inquiry__feedback--ok"
                    : "adam-clinic-inquiry__feedback adam-clinic-inquiry__feedback--err"
                }
                role="status"
              >
                {feedback}
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}




