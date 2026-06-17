import type { z } from "zod";
import type { aboutHeroDataSchema } from "@/schemas/sections";
import { theaAboutHeroDefaults } from "@/data/thea-about-sections";

type AboutHeroContent = z.infer<typeof aboutHeroDataSchema>;

const DEFAULT_BG =
  "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=80";

export default function AboutHeroSection({ content }: { content: AboutHeroContent }) {
  const title = content.title?.trim() || theaAboutHeroDefaults.title;
  const description = content.description?.trim() || theaAboutHeroDefaults.description;
  const backgroundImage =
    content.backgroundImage?.trim() || content.image?.trim() || theaAboutHeroDefaults.backgroundImage;
  const primaryAction = {
    ...theaAboutHeroDefaults.primaryAction,
    ...content.primaryAction,
  };
  const secondaryAction = {
    ...theaAboutHeroDefaults.secondaryAction,
    ...content.secondaryAction,
  };

  return (
    <section className="staynex-about-hero">
      <div className="staynex-about-hero__media">
        <img
          className="staynex-about-hero__image"
          src={backgroundImage || DEFAULT_BG}
          alt={`${title} — luxury real estate hero`}
          width={1800}
          height={720}
          decoding="async"
          fetchPriority="high"
        />
        <div className="staynex-about-hero__overlay" aria-hidden="true" />
        <div className="staynex-about-hero__content">
          <h1 className="staynex-about-hero__title">{title}</h1>
          <p className="staynex-about-hero__description">{description}</p>
          <div className="staynex-about-hero__actions">
            <a className="staynex-about-hero__btn staynex-about-hero__btn--primary" href={primaryAction.href}>
              {primaryAction.label}
            </a>
            <a
              className="staynex-about-hero__btn staynex-about-hero__btn--secondary"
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
