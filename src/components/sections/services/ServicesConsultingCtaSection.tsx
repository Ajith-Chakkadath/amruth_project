import type { z } from "zod";
import type { servicesConsultingCtaDataSchema } from "@/schemas/sections";
import { theaServicesConsultingCtaDefaults } from "@/data/staynex-services-sections";

type Content = z.infer<typeof servicesConsultingCtaDataSchema>;

export default function ServicesConsultingCtaSection({ content }: { content: Content }) {
  const title = content.title?.trim() || theaServicesConsultingCtaDefaults.title;
  const description =
    content.description?.trim() || theaServicesConsultingCtaDefaults.description;
  const primaryAction = {
    ...theaServicesConsultingCtaDefaults.primaryAction,
    ...content.primaryAction,
  };
  const secondaryAction = {
    ...theaServicesConsultingCtaDefaults.secondaryAction,
    ...content.secondaryAction,
  };

  return (
    <section className="staynex-services-cta">
      <div className="staynex-services-cta__shell">
        <div className="staynex-services-cta__panel">
          <div className="staynex-services-cta__copy">
            <h2 className="staynex-services-cta__title">{title}</h2>
            <p className="staynex-services-cta__description">{description}</p>
          </div>
          <div className="staynex-services-cta__actions">
            <a
              className="staynex-services-cta__btn staynex-services-cta__btn--primary"
              href={primaryAction.href}
            >
              {primaryAction.label}
            </a>
            <a
              className="staynex-services-cta__btn staynex-services-cta__btn--secondary"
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
