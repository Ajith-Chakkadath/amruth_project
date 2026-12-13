import type { z } from "zod";
import type { aboutMissionDataSchema } from "@/schemas/sections";
import { adamClinicAboutMissionDefaults } from "@/data/adam-clinic-about-sections";
import AboutMissionIcon from "./AboutMissionIcon";

type AboutMissionContent = z.infer<typeof aboutMissionDataSchema>;

function resolveCards(content: AboutMissionContent) {
  if (content.cards && content.cards.length > 0) {
    return content.cards;
  }
  if (content.pillars && content.pillars.length > 0) {
    return content.pillars.map((pillar, index) => ({
      icon: ["rocket", "eye", "heart"][index] ?? "rocket",
      title: pillar.title,
      description: pillar.description,
      bullets: undefined as string[] | undefined,
    }));
  }
  return adamClinicAboutMissionDefaults.cards;
}

export default function AboutMissionSection({ content }: { content: AboutMissionContent }) {
  const sectionTitle =
    content.sectionTitle?.trim() ||
    content.label?.trim() ||
    adamClinicAboutMissionDefaults.sectionTitle;
  const sectionDescription =
    content.sectionDescription?.trim() ||
    content.description?.trim() ||
    adamClinicAboutMissionDefaults.sectionDescription;
  const cards = resolveCards(content).slice(0, 3);

  return (
    <section className="adam-about-foundation" aria-label="Our Foundation">
      <div className="adam-about-foundation__shell">
        <header className="adam-about-foundation__header">
          <h2 className="adam-about-foundation__title">{sectionTitle}</h2>
          <p className="adam-about-foundation__description">{sectionDescription}</p>
        </header>

        <div className="adam-about-foundation__grid">
          {cards.map((card) => (
            <article key={card.title} className="adam-about-foundation__card">
              <span className="adam-about-foundation__icon-wrap" aria-hidden="true">
                <AboutMissionIcon name={card.icon} className="adam-about-foundation__icon" />
              </span>
              <h3 className="adam-about-foundation__card-title">{card.title}</h3>
              {"bullets" in card && card.bullets && card.bullets.length > 0 ? (
                <ul className="adam-about-foundation__list">
                  {card.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="adam-about-foundation__card-text">{card.description}</p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}




