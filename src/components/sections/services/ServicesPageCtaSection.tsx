import type { z } from "zod";
import type { servicesPageCtaDataSchema } from "@/schemas/sections";
import { adamClinicServicesPageCtaDefaults } from "@/data/adam-clinic-services-sections";

type Content = z.infer<typeof servicesPageCtaDataSchema>;

function resolveTitle(content: Content) {
  if (typeof content.title === "string" && content.title.trim()) {
    return content.title.trim();
  }
  if (Array.isArray(content.title) && content.title.length > 0) {
    return content.title.join(" ");
  }
  return adamClinicServicesPageCtaDefaults.title;
}

export default function ServicesPageCtaSection({ content }: { content: Content }) {
  const title = resolveTitle(content);
  const description = content.description?.trim() || adamClinicServicesPageCtaDefaults.description;
  const primaryAction = {
    ...adamClinicServicesPageCtaDefaults.primaryAction,
    ...content.primaryAction,
  };
  const secondaryAction = {
    ...adamClinicServicesPageCtaDefaults.secondaryAction,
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




