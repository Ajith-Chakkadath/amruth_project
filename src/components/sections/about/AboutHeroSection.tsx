import MarketingImage from "@/components/sections/MarketingImage";
import type { z } from "zod";
import type { aboutHeroDataSchema } from "@/schemas/sections";
import { adamClinicAboutHeroDefaults } from "@/data/adam-clinic-about-sections";

type AboutHeroContent = z.infer<typeof aboutHeroDataSchema>;

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
      <path
        d="M6 8.25L7.35 9.6L10.25 6.7"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 1.5L2.75 3.75V7.5C2.75 10.55 5.02 13.33 8 14.5C10.98 13.33 13.25 10.55 13.25 7.5V3.75L8 1.5Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function AboutHeroSection({ content }: { content: AboutHeroContent }) {
  const eyebrow = content.eyebrow?.trim() || adamClinicAboutHeroDefaults.eyebrow;
  const title =
    content.title?.trim() ||
    [content.titleLead, content.titleHighlight, content.titleAfter].filter(Boolean).join("") ||
    adamClinicAboutHeroDefaults.title;
  const description = content.description?.trim() || adamClinicAboutHeroDefaults.description;
  const stats =
    content.stats && content.stats.length > 0
      ? content.stats
      : adamClinicAboutHeroDefaults.stats;
  const imageSrc =
    content.image?.trim() || content.backgroundImage?.trim() || adamClinicAboutHeroDefaults.image;

  return (
    <section className="adam-about-hero">
      <div className="adam-about-hero__shell">
        <div className="adam-about-hero__inner">
          <div className="adam-about-hero__copy">
            <p className="adam-about-hero__badge">
              <CheckIcon />
              <span>{eyebrow}</span>
            </p>
            <h1 className="adam-about-hero__title">{title}</h1>
            <p className="adam-about-hero__description">{description}</p>

            <div className="adam-about-hero__stats">
              {stats.map((stat) => (
                <div key={`${stat.value}-${stat.label}`} className="adam-about-hero__stat">
                  <p className="adam-about-hero__stat-value">{stat.value}</p>
                  <p className="adam-about-hero__stat-label">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="adam-about-hero__visual">
            <figure className="adam-about-hero__figure">
              <MarketingImage
                className="adam-about-hero__image"
                src={imageSrc}
                alt="Modern clinic reception area"
                width={560}
                height={420}
                decoding="async"
                fetchPriority="high"
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}



