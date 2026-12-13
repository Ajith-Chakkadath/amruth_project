import type { z } from "zod";
import type { servicesConsultingGridDataSchema } from "@/schemas/sections";
import { theaServicesConsultingGridDefaults } from "@/data/staynex-services-sections";
import ServicesConsultingIcon, {
  type ServicesConsultingIconName,
} from "@/components/sections/services/ServicesConsultingIcon";

type Content = z.infer<typeof servicesConsultingGridDataSchema>;

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M7 10.2 9 12.2 13 8.2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ServicesConsultingGridSection({ content }: { content: Content }) {
  const title = content.title?.trim() || theaServicesConsultingGridDefaults.title;
  const description =
    content.description?.trim() || theaServicesConsultingGridDefaults.description;
  const cards =
    content.cards?.length > 0 ? content.cards : theaServicesConsultingGridDefaults.cards;

  return (
    <section className="staynex-services-grid">
      <div className="staynex-services-grid__shell">
        <header className="staynex-services-grid__header">
          <h2 className="staynex-services-grid__title">{title}</h2>
          <p className="staynex-services-grid__description">{description}</p>
        </header>

        <div className="staynex-services-grid__cards">
          {cards.map((card, index) => {
            const icon = (card.icon ?? "buy") as ServicesConsultingIconName;
            const features = card.features?.length > 0 ? card.features : [];

            return (
              <article key={`${card.title}-${index}`} className="staynex-services-grid__card">
                <span className="staynex-services-grid__icon-wrap" aria-hidden="true">
                  <ServicesConsultingIcon name={icon} className="staynex-services-grid__icon" />
                </span>
                <h3 className="staynex-services-grid__card-title">{card.title}</h3>
                <p className="staynex-services-grid__card-text">{card.description}</p>
                {features.length > 0 ? (
                  <ul className="staynex-services-grid__features">
                    {features.map((feature, featureIndex) => (
                      <li key={`${feature}-${featureIndex}`}>
                        <CheckIcon className="staynex-services-grid__check" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
