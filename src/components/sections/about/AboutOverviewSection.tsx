import type { z } from "zod";
import type { aboutOverviewDataSchema } from "@/schemas/sections";
import { staynexAboutOverviewDefaults } from "@/data/thea-about-sections";

type AboutOverviewContent = z.infer<typeof aboutOverviewDataSchema>;

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80";

export default function AboutOverviewSection({ content }: { content: AboutOverviewContent }) {
  const eyebrow = content.eyebrow?.trim() || staynexAboutOverviewDefaults.eyebrow;
  const title = content.title?.trim() || staynexAboutOverviewDefaults.title;
  const description = content.description?.trim() || staynexAboutOverviewDefaults.description;
  const subDescription = content.subDescription?.trim();
  const stats =
    content.stats && content.stats.length >= 2
      ? content.stats.slice(0, 2)
      : staynexAboutOverviewDefaults.stats;
  const featuredImage = content.images?.[0]?.trim() || DEFAULT_IMAGE;

  return (
    <section className="staynex-about-legacy">
      <div className="staynex-about-legacy__shell">
        <div className="staynex-about-legacy__inner">
          <div className="staynex-about-legacy__copy">
            <p className="staynex-about-legacy__eyebrow">{eyebrow}</p>
            <h2 className="staynex-about-legacy__title">{title}</h2>
            <p className="staynex-about-legacy__description">{description}</p>
            {subDescription ? (
              <p className="staynex-about-legacy__description">{subDescription}</p>
            ) : null}
            <div className="staynex-about-legacy__stats">
              {stats.map((stat) => (
                <div key={`${stat.value}-${stat.label}`} className="staynex-about-legacy__stat">
                  <p className="staynex-about-legacy__stat-value">{stat.value}</p>
                  <p className="staynex-about-legacy__stat-label">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <figure className="staynex-about-legacy__figure">
            <img
              className="staynex-about-legacy__image"
              src={featuredImage}
              alt={`${title} — luxury property showcase`}
              width={640}
              height={640}
              decoding="async"
              loading="lazy"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
