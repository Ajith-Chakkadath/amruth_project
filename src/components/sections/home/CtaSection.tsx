import type { z } from "zod";
import type { ctaDataSchema } from "@/schemas/sections";
import { staynexHomeCtaDefaults } from "@/data/staynex-home-sections";

type CtaContent = z.infer<typeof ctaDataSchema>;

function CalendarIcon() {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
      <rect x="3" y="4.5" width="14" height="12.5" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 8.5h14M7 3v3M13 3v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function CtaSection({
  content,
  anchorId = "contact",
}: {
  content: CtaContent;
  anchorId?: string;
}) {
  const title = content.title?.trim() || staynexHomeCtaDefaults.title;
  const description =
    content.description?.trim() || staynexHomeCtaDefaults.description;
  const primaryLabel = content.action?.label?.trim() || staynexHomeCtaDefaults.action.label;
  const primaryHref = content.action?.href?.trim() || staynexHomeCtaDefaults.action.href;
  const secondaryLabel =
    content.secondaryAction?.label?.trim() || staynexHomeCtaDefaults.secondaryAction?.label;
  const secondaryHref =
    content.secondaryAction?.href?.trim() || staynexHomeCtaDefaults.secondaryAction?.href;

  return (
    <section className="staynex-cta" id={anchorId}>
      <div className="staynex-cta__shell">
        <div className="staynex-cta__card">
          <h2 className="staynex-cta__title">{title}</h2>
          <p className="staynex-cta__description">{description}</p>
          <div className="staynex-cta__actions">
            <a className="staynex-cta__btn staynex-cta__btn--primary" href={primaryHref}>
              <CalendarIcon />
              <span>{primaryLabel}</span>
            </a>
            {secondaryLabel && secondaryHref ? (
              <a className="staynex-cta__btn staynex-cta__btn--secondary" href={secondaryHref}>
                {secondaryLabel}
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
