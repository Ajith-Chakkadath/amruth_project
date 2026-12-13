import type { z } from "zod";
import Link from "next/link";
import type { introDataSchema } from "@/schemas/sections";
import SimpleIcon from "../SimpleIcon";

type IntroContent = z.infer<typeof introDataSchema>;

const DEFAULT_STATS = [
  { value: "UAE", label: "JURISDICTION" },
  { value: "RAK", label: "ECONOMIC ZONE" },
];

export default function IntroSection({
  content,
  anchorId,
}: {
  content: IntroContent;
  anchorId?: string;
}) {
  const rawTitle =
    Array.isArray(content.title) && content.title.length > 0
      ? content.title
      : ["The Foundation of", "Digital Trust"];

  const titleLines =
    rawTitle.length >= 2
      ? rawTitle
      : rawTitle[0]?.includes("Foundation of") && rawTitle[0]?.includes("Digital Trust")
        ? ["The Foundation of", "Digital Trust"]
        : rawTitle;

  const description =
    typeof content.description === "string" && content.description.trim() !== ""
      ? content.description
      : "Adam Clinic delivers trusted medical care with modern facilities, experienced clinicians, and a patient-first approach.";

  const more =
    typeof content.more === "string" && content.more.trim() !== ""
      ? content.more
      : "Our approach is built on three core pillars: regulatory compliance, architectural integrity, and cryptographic security. We do not participate in speculative retail markets; we build utility-driven ecosystems for the modern enterprise.";

  const stats =
    content.stats && content.stats.length > 0 ? content.stats : DEFAULT_STATS;

  const cardLabel = content.cardLabel?.trim() || "LICENSING AUTHORITY";
  const cardDescription =
    content.cardDescription?.trim() ||
    "Our team combines evidence-based treatment with the personal attention every patient deserves.";
  const cardLinkLabel = content.cardLinkLabel?.trim() || "REVIEW CERTIFICATION";
  const cardHref = content.cardHref?.trim() || "/about";

  return (
    <section className="adam-clinic-foundation" id={anchorId ?? undefined}>
      <div className="section-shell adam-clinic-foundation__inner">
        <div className="adam-clinic-foundation__left">
          <h2 className="adam-clinic-foundation__title">
            {titleLines.slice(0, 2).map((line, i) => (
              <span key={`${line}-${i}`}>{line}</span>
            ))}
          </h2>
          <p className="adam-clinic-foundation__description">{description}</p>
          <p className="adam-clinic-foundation__description">{more}</p>

          <div className="adam-clinic-foundation__divider" aria-hidden="true" />

          <div className="adam-clinic-foundation__stats" role="list">
            {stats.map((stat) => (
              <div key={`${stat.value}-${stat.label}`} className="adam-clinic-foundation__stat" role="listitem">
                <p className="adam-clinic-foundation__stat-value">{stat.value}</p>
                <p className="adam-clinic-foundation__stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <aside className="adam-clinic-foundation__right" aria-label="Licensing authority">
          <div className="adam-clinic-foundation-card">
            <div className="adam-clinic-foundation-card__icon" aria-hidden="true">
              <span className="adam-clinic-foundation-card__icon-ring">
                <SimpleIcon name="shield" className="adam-clinic-foundation-card__icon-svg" />
              </span>
            </div>
            <p className="adam-clinic-foundation-card__label">{cardLabel}</p>
            <p className="adam-clinic-foundation-card__text">{cardDescription}</p>
            <Link className="adam-clinic-foundation-card__link" href={cardHref}>
              {cardLinkLabel}
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}


