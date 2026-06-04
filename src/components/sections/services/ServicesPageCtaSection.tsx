import type { z } from "zod";
import type { servicesPageCtaDataSchema } from "@/schemas/sections";
import { theaServicesPageCtaDefaults } from "@/data/thea-services-sections";

type Content = z.infer<typeof servicesPageCtaDataSchema>;

function resolveTitle(content: Content) {
  if (typeof content.title === "string" && content.title.trim()) {
    return content.title.trim();
  }
  if (Array.isArray(content.title) && content.title.length > 0) {
    return content.title.join(" ");
  }
  return theaServicesPageCtaDefaults.title;
}

export default function ServicesPageCtaSection({ content }: { content: Content }) {
  const title = resolveTitle(content);
  const description = content.description?.trim() || theaServicesPageCtaDefaults.description;
  const primaryAction = {
    ...theaServicesPageCtaDefaults.primaryAction,
    ...content.primaryAction,
  };
  const secondaryAction = {
    ...theaServicesPageCtaDefaults.secondaryAction,
    ...content.secondaryAction,
  };

  return (
    <section className="adam-services-cta">
      <div className="adam-services-cta__shell">
        <div className="adam-services-cta__panel">
          <h2 className="adam-services-cta__title">{title}</h2>
          <p className="adam-services-cta__description">{description}</p>
          <div className="adam-services-cta__actions">
            <a className="adam-services-cta__btn adam-services-cta__btn--primary" href={primaryAction.href}>
              {primaryAction.label}
            </a>
            <a
              className="adam-services-cta__btn adam-services-cta__btn--secondary"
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
