import type { aboutCtaDataSchema } from "@/schemas/sections";
import type { z } from "zod";
import { adamClinicAboutCtaDefaults } from "@/data/adam-clinic-about-sections";

type AboutCtaContent = z.infer<typeof aboutCtaDataSchema>;

function resolveTitle(content: AboutCtaContent) {
  if (typeof content.title === "string" && content.title.trim()) {
    return content.title.trim();
  }
  if (Array.isArray(content.title) && content.title.length > 0) {
    return content.title.join(" ");
  }
  return adamClinicAboutCtaDefaults.title;
}

export default function AboutCta({ content }: { content: AboutCtaContent }) {
  const title = resolveTitle(content);
  const description = content.description?.trim() || adamClinicAboutCtaDefaults.description;
  const primaryAction = {
    ...adamClinicAboutCtaDefaults.primaryAction,
    ...content.primaryAction,
  };
  const secondaryAction = {
    ...adamClinicAboutCtaDefaults.secondaryAction,
    ...content.secondaryAction,
  };

  return (
    <section className="adam-about-cta">
      <div className="adam-about-cta__shell">
        <div className="adam-about-cta__panel">
          <h2 className="adam-about-cta__title">{title}</h2>
          <p className="adam-about-cta__description">{description}</p>
          <div className="adam-about-cta__actions">
            <a className="adam-about-cta__btn adam-about-cta__btn--primary" href={primaryAction.href}>
              {primaryAction.label}
            </a>
            <a
              className="adam-about-cta__btn adam-about-cta__btn--secondary"
              href={secondaryAction.href}
            >
              {secondaryAction.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}




