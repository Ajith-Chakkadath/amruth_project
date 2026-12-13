import Image from "next/image";
import type { z } from "zod";
import type { servicesCapabilityCardsDataSchema } from "@/schemas/sections";
import { theaServicesCapabilityCardsDefaults } from "@/data/staynex-services-sections";
import ServicesCapabilityIcon from "./ServicesCapabilityIcon";

type Content = z.infer<typeof servicesCapabilityCardsDataSchema>;

export default function ServicesCapabilityCardsSection({ content }: { content: Content }) {
  const cards =
    content.cards?.length > 0 ? content.cards : theaServicesCapabilityCardsDefaults.cards;

  return (
    <section className="staynex-services-cards">
      <div className="staynex-services-cards__shell">
        <div className="staynex-services-cards__grid">
          {cards.map((card) => {
            const defaultCard = theaServicesCapabilityCardsDefaults.cards.find(
              (item) => item.title === card.title,
            );
            const image = card.image?.trim() || defaultCard?.image || "";

            return (
              <article key={card.title} className="staynex-services-cards__card">
                <div className="staynex-services-cards__media">
                  {image ? (
                    <Image
                      className="staynex-services-cards__image"
                      src={image}
                      alt=""
                      width={400}
                      height={260}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="staynex-services-cards__image-placeholder" aria-hidden="true" />
                  )}
                </div>
                <div className="staynex-services-cards__body">
                  <div className="staynex-services-cards__heading">
                    <span className="staynex-services-cards__icon-wrap" aria-hidden="true">
                      <ServicesCapabilityIcon
                        name={card.icon || "pill"}
                        className="staynex-services-cards__icon"
                      />
                    </span>
                    <h2 className="staynex-services-cards__title">{card.title}</h2>
                  </div>
                  <p className="staynex-services-cards__text">{card.description}</p>
                  <ul className="staynex-services-cards__features">
                    {card.features.map((feature) => (
                      <li key={feature} className="staynex-services-cards__feature">
                        <span className="staynex-services-cards__check" aria-hidden="true" />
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
