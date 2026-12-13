import type { z } from "zod";
import type { aboutMissionDataSchema } from "@/schemas/sections";
import { theaAboutMissionDefaults } from "@/data/staynex-about-sections";
import AboutMissionIcon from "./AboutMissionIcon";

type AboutMissionContent = z.infer<typeof aboutMissionDataSchema>;

function resolveCards(content: AboutMissionContent) {
  if (content.cards && content.cards.length > 0) {
    return content.cards;
  }
  return theaAboutMissionDefaults.cards;
}

export default function AboutMissionSection({ content }: { content: AboutMissionContent }) {
  const sectionTitle =
    content.sectionTitle?.trim() ||
    content.label?.trim() ||
    theaAboutMissionDefaults.sectionTitle;
  const sectionDescription =
    content.sectionDescription?.trim() ||
    content.description?.trim() ||
    theaAboutMissionDefaults.sectionDescription;
  const cards = resolveCards(content).slice(0, 2);

  return (
    <section className="staynex-about-principles" aria-label={sectionTitle}>
      <div className="staynex-about-principles__shell">
        <header className="staynex-about-principles__header">
          <h2 className="staynex-about-principles__title">{sectionTitle}</h2>
          <p className="staynex-about-principles__description">{sectionDescription}</p>
        </header>

        <div className="staynex-about-principles__grid">
          {cards.map((card) => (
            <article key={card.title} className="staynex-about-principles__card">
              <span className="staynex-about-principles__icon-wrap" aria-hidden="true">
                <AboutMissionIcon name={card.icon} className="staynex-about-principles__icon" />
              </span>
              <h3 className="staynex-about-principles__card-title">{card.title}</h3>
              <p className="staynex-about-principles__card-text">{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
