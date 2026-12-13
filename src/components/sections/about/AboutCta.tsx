"use client";

import { useState, type FormEvent } from "react";
import type { aboutCtaDataSchema } from "@/schemas/sections";
import type { z } from "zod";
import { theaAboutCtaDefaults } from "@/data/staynex-about-sections";

type AboutCtaContent = z.infer<typeof aboutCtaDataSchema>;

function resolveTitle(content: AboutCtaContent) {
  if (typeof content.title === "string" && content.title.trim()) {
    return content.title.trim();
  }
  if (Array.isArray(content.title) && content.title.length > 0) {
    return content.title.join(" ");
  }
  return theaAboutCtaDefaults.title;
}

export default function AboutCta({ content }: { content: AboutCtaContent }) {
  const title = resolveTitle(content);
  const description = content.description?.trim() || theaAboutCtaDefaults.description;
  const emailPlaceholder =
    content.emailPlaceholder?.trim() || theaAboutCtaDefaults.emailPlaceholder;
  const subscribeLabel =
    content.subscribeLabel?.trim() || theaAboutCtaDefaults.subscribeLabel;
  const successMessage =
    content.successMessage?.trim() || theaAboutCtaDefaults.successMessage;

  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = (form.elements.namedItem("about-newsletter-email") as HTMLInputElement)?.value;
    if (!email?.trim()) return;

    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/v1/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), source: "about" }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: { message?: string } };
      if (!res.ok) {
        setStatus("err");
        setFeedback(json.error?.message || "Something went wrong. Please try again.");
        return;
      }
      setStatus("ok");
      setFeedback(successMessage);
      form.reset();
    } catch {
      setStatus("err");
      setFeedback("Network error. Please try again.");
    }
  }

  return (
    <section className="staynex-about-newsletter">
      <div className="staynex-about-newsletter__shell">
        <h2 className="staynex-about-newsletter__title">{title}</h2>
        <p className="staynex-about-newsletter__description">{description}</p>
        <form className="staynex-about-newsletter__form" onSubmit={handleSubscribe}>
          <label className="staynex-about-newsletter__field">
            <span className="visually-hidden">Email address</span>
            <input
              type="email"
              name="about-newsletter-email"
              placeholder={emailPlaceholder}
              autoComplete="email"
              required
              disabled={status === "loading"}
              suppressHydrationWarning
            />
          </label>
          <button
            type="submit"
            className="staynex-about-newsletter__submit"
            disabled={status === "loading"}
            suppressHydrationWarning
          >
            {status === "loading" ? "Subscribing…" : subscribeLabel}
          </button>
        </form>
        {feedback ? (
          <p
            className={`staynex-about-newsletter__feedback${
              status === "ok" ? " is-success" : " is-error"
            }`}
            role="status"
            aria-live="polite"
          >
            {feedback}
          </p>
        ) : null}
      </div>
    </section>
  );
}
