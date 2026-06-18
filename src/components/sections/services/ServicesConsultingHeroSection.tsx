import type { z } from "zod";
import type { servicesConsultingHeroDataSchema } from "@/schemas/sections";
import { theaServicesConsultingHeroDefaults } from "@/data/thea-services-sections";

type Content = z.infer<typeof servicesConsultingHeroDataSchema>;

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=80";

export default function ServicesConsultingHeroSection({ content }: { content: Content }) {
  const badge = content.badge?.trim() || theaServicesConsultingHeroDefaults.badge;
  const title = content.title?.trim() || theaServicesConsultingHeroDefaults.title;
  const description =
    content.description?.trim() || theaServicesConsultingHeroDefaults.description;
  const backgroundImage =
    content.backgroundImage?.trim() || theaServicesConsultingHeroDefaults.backgroundImage;
  const primaryAction = {
    ...theaServicesConsultingHeroDefaults.primaryAction,
    ...content.primaryAction,
  };
  const secondaryAction = {
    ...theaServicesConsultingHeroDefaults.secondaryAction,
    ...content.secondaryAction,
  };

  return (
    <section className="staynex-services-hero">
      <div className="staynex-services-hero__shell">
        <div className="staynex-services-hero__card">
          <div className="staynex-services-hero__media">
            <img
              className="staynex-services-hero__image"
              src={backgroundImage || FALLBACK_IMAGE}
              alt={`${title} — professional real estate services`}
              width={1280}
              height={340}
              decoding="async"
              fetchPriority="high"
            />
            <div className="staynex-services-hero__overlay" aria-hidden="true" />
          </div>
          <div className="staynex-services-hero__content">
            <p className="staynex-services-hero__badge">{badge}</p>
            <h1 className="staynex-services-hero__title">{title}</h1>
            <p className="staynex-services-hero__description">{description}</p>
            <div className="staynex-services-hero__actions">
              <a
                className="staynex-services-hero__btn staynex-services-hero__btn--primary"
                href={primaryAction.href}
              >
                {primaryAction.label}
              </a>
              <a
                className="staynex-services-hero__btn staynex-services-hero__btn--secondary"
                href={secondaryAction.href}
              >
                {secondaryAction.label}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
