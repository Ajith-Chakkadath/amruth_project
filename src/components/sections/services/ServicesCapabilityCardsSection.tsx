import MarketingImage from "@/components/sections/MarketingImage";
import type { z } from "zod";
import type { servicesCapabilityCardsDataSchema } from "@/schemas/sections";
import { adamClinicServicesCapabilityCardsDefaults } from "@/data/adam-clinic-services-sections";
import ServicesCapabilityIcon from "./ServicesCapabilityIcon";
import { serviceIllustrationAlt } from "@/lib/image-alt";

type Content = z.infer<typeof servicesCapabilityCardsDataSchema>;

export default function ServicesCapabilityCardsSection({ content }: { content: Content }) {
  const cards =
    content.cards?.length > 0 ? content.cards : adamClinicServicesCapabilityCardsDefaults.cards;

  return (
    <section className="adam-clinic-services-cards">
      <div className="adam-clinic-services-cards__shell">
        <div className="adam-clinic-services-cards__grid">
          {cards.map((card) => {
            const defaultCard = adamClinicServicesCapabilityCardsDefaults.cards.find(
              (item) => item.title === card.title,
            );
            const image = card.image?.trim() || defaultCard?.image || "";

            return (
              <article key={card.title} className="adam-clinic-services-cards__card">
                <div className="adam-clinic-services-cards__media">
                  {image ? (
                    <MarketingImage
                      className="adam-clinic-services-cards__image"
                      src={image}
                      alt={serviceIllustrationAlt(card.title)}
                      width={400}
                      height={260}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="adam-clinic-services-cards__image-placeholder" aria-hidden="true" />
                  )}
                </div>
                <div className="adam-clinic-services-cards__body">
                  <div className="adam-clinic-services-cards__heading">
                    <span className="adam-clinic-services-cards__icon-wrap" aria-hidden="true">
                      <ServicesCapabilityIcon
                        name={card.icon || "pill"}
                        className="adam-clinic-services-cards__icon"
                      />
                    </span>
                    <h2 className="adam-clinic-services-cards__title">{card.title}</h2>
                  </div>
                  <p className="adam-clinic-services-cards__text">{card.description}</p>
                  <ul className="adam-clinic-services-cards__features">
                    {card.features.map((feature) => (
                      <li key={feature} className="adam-clinic-services-cards__feature">
                        <span className="adam-clinic-services-cards__check" aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}





